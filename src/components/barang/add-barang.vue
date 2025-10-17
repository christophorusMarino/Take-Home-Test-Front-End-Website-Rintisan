<template>
  <n-modal
    v-model:show="showModal"
    preset="card"
    :title="props.barang_id ? formValue.nama_barang : 'Tambah Barang Baru'"
    style="width: 800px"
  >
    <n-form ref="formRef" :model="formValue" :rules="rules">
      <n-card :content-style="{ padding: '12px' }">
        <span class="font-bold text-md">Info Barang</span>
        <n-form-item class="mt-2" path="nama_barang" label="Nama Barang">
          <n-input
            v-model:value="formValue.nama_barang"
            placeholder="Contoh: Ayam Goreng"
          />
        </n-form-item>

        <div class="mb-2 border-b border-gray-200">
          <div class="flex items-center justify-between mb-0">
            <label class="text-sm text-gray-700">
              Deskripsi Barang
              <span class="text-xs text-gray-400 font-normal ml-1">
                (Optional)
              </span>
            </label>

            <n-button
              text
              size="small"
              @click="isDescriptionOpen = !isDescriptionOpen"
            >
              <n-icon :size="18">
                <ChevronUp
                  :class="`${isDescriptionOpen ? 'rotate-180' : null}`"
                />
              </n-icon>
            </n-button>
          </div>

          <n-collapse-transition :show="isDescriptionOpen">
            <n-form-item path="deskripsi" class="!mb-0">
              <n-input
                v-model:value="formValue.deskripsi"
                placeholder="Masukkan deskripsi barang..."
                type="textarea"
                :autosize="{
                  minRows: 3,
                  maxRows: 5,
                }"
              />
            </n-form-item>
          </n-collapse-transition>
        </div>
      </n-card>
      <n-card :content-style="{ padding: '12px' }">
        <span class="font-bold text-md">Organisasi Barang</span>
        <n-form-item class="mt-2" path="kategori" label="Kategori Barang">
          <n-select
            v-model:value="formValue.kategori"
            :options="kategoriBarang"
            placeholder="Pilih kategori barang"
            label-field="name"
            value-field="id"
          />
        </n-form-item>
      </n-card>
      <n-card :content-style="{ padding: '12px' }">
        <div>
          <span class="text-sm text-gray-700 block mb-2"> Foto Barang </span>

          <div
            class="border border-gray-200 rounded-lg p-4 flex items-center justify-between"
          >
            <div class="flex items-center gap-4">
              <div
                class="w-16 h-16 rounded-lg flex items-center justify-center bg-gray-50 border border-gray-200 overflow-hidden flex-shrink-0"
              >
                <n-image
                  v-if="filePreviewUrl"
                  :src="filePreviewUrl"
                  :preview-disabled="true"
                  width="64"
                  height="64"
                  object-fit="cover"
                />
                <n-icon v-else :size="24" class="text-gray-400">
                  <ImageIcon />
                </n-icon>
              </div>

              <div>
                <span class="font-semibold text-gray-800 block">
                  Unggah foto
                </span>
                <span class="text-xs text-gray-500">
                  Format .png & .jpg up to 2MB
                </span>
              </div>
            </div>

            <n-upload
              :show-file-list="false"
              :max="1"
              accept=".png,.jpg,.jpeg"
              @change="handleFileChange"
              class="justify-end inline-flex"
            >
              <n-button color="purple" size="medium"> Unggah Foto </n-button>
            </n-upload>
          </div>
        </div>
      </n-card>
      <n-card class="mt-2" :content-style="{ padding: '12px' }">
        <span class="font-bold text-md">Harga</span>
        <n-form-item class="mt-2" path="harga" label="Harga">
          <n-input v-model:value="formValue.harga" placeholder="Masukkan Harga">
            <template #prefix> Rp. </template>
          </n-input>
        </n-form-item>
      </n-card>
      <n-card class="mt-2" :content-style="{ padding: '12px' }">
        <div class="grid">
          <span class="font-bold text-md">Detail Barang</span>
          <span class="text-xs text-gray-400">
            Pilih tipe barang yang sesuai dengan barang anda
          </span>
        </div>
        <n-divider :style="{ margin: '10px 0' }" />
        <div class="flex flex-wrap gap-2">
          <n-form-item class="flex-1" path="sku" label="Kode Barang (SKU)">
            <n-input
              v-model:value="formValue.sku"
              placeholder="Contoh: AG001"
            />
          </n-form-item>
          <n-form-item class="flex-1" path="unit" label="Unit Barang">
            <n-input
              v-model:value="formValue.unit"
              placeholder="Contoh: kg, pcs, unit"
            />
          </n-form-item>
        </div>
      </n-card>
      <n-card class="mt-2" :content-style="{ padding: '12px' }">
        <div class="flex items-start justify-between mb-2">
          <div class="grid">
            <span class="font-bold text-md">Add On</span>
            <span class="text-xs text-gray-400">
              Tambahkan Add On pada barang Anda
            </span>
          </div>
          <span v-if="addedAddOns.length" class="text-xs text-gray-400 mt-1">
            Limit Penambahan Add On ({{ addedAddOns.length || 0 }}/
            {{ MAX_ADDON_LIMIT }})
          </span>
        </div>

        <div class="flex items-center gap-2 mb-6">
          <n-select
            v-model:value="selectedAddOnId"
            :options="filteredListAddOn"
            placeholder="-- Pilih Add On --"
            :disabled="currentAddOnCount"
            value-field="id"
            label-field="name"
            class="flex-grow"
          />
          <n-button
            color="purple"
            size="medium"
            :disabled="!selectedAddOnId || currentAddOnCount"
            @click="addAddOn"
          >
            <n-icon class="mr-1"><Add /></n-icon> Tambah
          </n-button>
        </div>

        <div class="border-t border-gray-200 pt-4" v-if="addedAddOns.length">
          <n-data-table
            :columns="headerAddOn"
            :data="addedAddOns"
          ></n-data-table>
        </div>
      </n-card>
    </n-form>

    <template #action>
      <div class="flex flex-wrap gap-2 justify-between">
        <div class="flex flex-wrap gap-2 justify-start">
          <n-button
            v-if="props.barang_id"
            text
            type="error"
            :loading="btnLoading"
            @click="deleteData"
          >
            <template #icon>
              <n-icon>
                <TrashOutline />
              </n-icon>
            </template>
            Hapus Barang
          </n-button>
        </div>
        <div class="flex flex-wrap gap-2 justify-end">
          <n-button @click="closeDialog">Batal</n-button>
          <n-button
            color="purple"
            :loading="btnLoading"
            :disabled="btnValid"
            @click="handleSubmit"
          >
            Simpan
          </n-button>
        </div>
      </div>
    </template>
  </n-modal>
</template>

<script setup>
import { h, reactive, ref, watch, computed } from "vue";
import {
  NModal,
  NForm,
  NFormItem,
  NInput,
  NDivider,
  NButton,
  NCollapseTransition,
  NIcon,
  NCard,
  NSelect,
  NImage,
  NUpload,
  NDataTable,
  NTag,
  NSwitch,
  useMessage,
} from "naive-ui";
import {
  ChevronUp,
  Image as ImageIcon,
  Add,
  TrashOutline,
} from "@vicons/ionicons5";
import store from "../../store";

const props = defineProps({
  barang_id: {
    type: [Number],
    default: null,
  },
});
const message = useMessage();
const showModal = ref(false);
const emit = defineEmits(["closed"]);
const formRef = ref(null);
const formValue = reactive({
  nama_barang: null,
  barcode: null,
  deskripsi: null,
  kategori: null,
  harga: null,
  sku: null,
  unit: null,
  has_variant: false,
  as_addon: false,
  has_addon: false,
  add_on: [],
});
const valFromApi = reactive({});
const btnValid = ref(true);
const btnLoading = ref(false);
const isDescriptionOpen = ref(false);
const kategoriBarang = ref([]);
const listAddOn = ref([]);
const uploadedFile = ref(null);
const filePreviewUrl = ref(null);
const valFromApiFilePreviewUrl = ref(null);
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_ADDON_LIMIT = 5;
const rules = {
  nama_barang: {
    required: true,
    message: "Nama barang wajib diisi",
    trigger: ["input", "blur"],
  },
  kategori: {
    type: "number",
    required: true,
    message: "Kategori barang wajib diisi",
    trigger: ["blur", "change"],
  },
  harga: {
    required: true,
    message: "Harga wajib diisi",
    trigger: ["input", "blur"],
  },
  sku: {
    required: true,
    message: "Sku wajib diisi",
    trigger: ["input", "blur"],
  },
  unit: {
    required: true,
    message: "Unit barang wajib diisi",
    trigger: ["input", "blur"],
  },
};
const selectedAddOnId = ref(null);
const addedAddOns = ref([]);
const valApiAddedAddOns = ref([]);
const deletedAddOns = ref([]);
const currentAddOnCount = computed(
  () => addedAddOns.value.length >= MAX_ADDON_LIMIT
);
const filteredListAddOn = computed(() => {
  const addedIds = addedAddOns.value.map((a) => a.id);
  return listAddOn.value.map((addon) => ({
    ...addon,
    disabled: addedIds.includes(addon.id),
  }));
});

const headerAddOn = [
  {
    title: "Add On",
    key: "name",
    render(row) {
      return h("div", { class: "flex flex-col" }, [
        h("div", { class: "flex items-center gap-2" }, [
          h("span", { class: "font-medium text-blue-800" }, row.name),
          h(
            NTag,
            {
              type: "warning",
              size: "small",
              bordered: false,
              class: "ml-6",
            },
            () => (row.is_active ? "Aktif" : "Nonaktif")
          ),
        ]),
        h(
          "span",
          { class: "text-xs text-gray-500" },
          `${row.options_count} Pilihan`
        ),
      ]);
    },
  },
  {
    title: "Status",
    key: "is_active",
    width: "30%",
    align: "center",
    render(row) {
      return h(NSwitch, {
        value: row.is_active,
        "onUpdate:value": (val) => {
          row.is_active = val;
          props.barang_id ? (row.status = "E") : null;
        },
      });
    },
  },
  {
    title: "Tindakan",
    key: "action",
    width: "25%",
    align: "center",
    render(row) {
      return h(
        NButton,
        {
          text: true,
          type: "error",
          onClick: () => handleDeleteAddOn(row.id),
        },
        () => h(NIcon, { size: 18 }, () => h(TrashOutline))
      );
    },
  },
];

function validateFormInstantly() {
  const isDifferent =
    JSON.stringify(formValue) !== JSON.stringify(valFromApi) ||
    JSON.stringify(addedAddOns.value) !==
      JSON.stringify(valApiAddedAddOns.value) ||
    (filePreviewUrl.value &&
      filePreviewUrl.value !== valFromApiFilePreviewUrl.value);

  formRef.value
    ?.validate()
    .then(() => {
      if (props.barang_id) {
        btnValid.value = !isDifferent;
      } else {
        btnValid.value = false;
      }
    })
    .catch(() => {
      btnValid.value = true;
    });
}

watch(showModal, (newVal) => {
  if (newVal) {
    if (props.barang_id) {
      getDetailBarang();
    }
    getListAddOn();
    getListKategori();
  } else {
    resetValue();
  }
});

watch(
  [formValue, () => addedAddOns.value, () => filePreviewUrl.value],
  () => {
    setTimeout(() => {
      validateFormInstantly();
    }, 0);
  },
  { deep: true }
);

function getListAddOn() {
  store.dispatch("barang/getListAddOn").then((response) => {
    listAddOn.value = response.data;
  });
}

function getListKategori() {
  store.dispatch("barang/getListKategori").then((response) => {
    kategoriBarang.value = response.data;
  });
}

function getDetailBarang() {
  const dataSend = new FormData();
  dataSend.append("id_barang", props.barang_id);
  store
    .dispatch("barang/getDetailBarang", dataSend)
    .then((response) => {
      Object.assign(formValue, {
        ...response.data,
        nama_barang: response.data.name,
        deskripsi: response.data.description,
        kategori: response.data.category.id,
        harga: String(response.data.price),
      });
      Object.assign(valFromApi, formValue);
      isDescriptionOpen.value = response.data.description ? true : false;
      if (response.data.image) {
        filePreviewUrl.value = `https://api.sandbox.kasheer.id/storage/${response.data.image}`;
        valFromApiFilePreviewUrl.value = structuredClone(
          `https://api.sandbox.kasheer.id/storage/${response.data.image}`
        );
      }
      mappingAddOn(response.data.add_on_link);
    })
    .catch((error) => {
      message.error(error.message);
      closeDialog();
    });
}

function mappingAddOn(value) {
  let mapData = [];
  value.map((el) => {
    let mapTemp = {
      id: el.add_on_group.id,
      id_add_on_link: el.id,
      name: el.add_on_group.name,
      is_active: el.is_active ? true : false,
      options_count: el.add_on_group.add_on_item_count,
      status: "N",
      position: el.position,
    };
    mapData.push(mapTemp);
  });
  addedAddOns.value = mapData;
  valApiAddedAddOns.value = structuredClone(mapData);
}

function handleFileChange({ fileList }) {
  if (fileList.length > 0) {
    const file = fileList[0].file;

    if (file.size > MAX_FILE_SIZE) {
      uploadedFile.value = null;
      filePreviewUrl.value = null;
      message.error(
        `Ukuran file maksimal adalah 2MB. File Anda: ${(
          file.size /
          1024 /
          1024
        ).toFixed(2)} MB.`
      );
      return; // Hentikan proses
    }

    uploadedFile.value = file;
    filePreviewUrl.value = URL.createObjectURL(file);
  } else {
    uploadedFile.value = null;
    filePreviewUrl.value = null;
  }
}

function addAddOn() {
  const usedPositions = [
    ...addedAddOns.value.map((a) => a.position),
    ...deletedAddOns.value.map((d) => d.position),
  ].filter(Boolean);
  let unique = 1;
  while (usedPositions.includes(unique)) {
    unique++;
  }

  if (currentAddOnCount.value >= MAX_ADDON_LIMIT) {
    message.warning(
      `Anda sudah mencapai batas maksimal ${MAX_ADDON_LIMIT} Add On.`
    );
    return;
  }

  const selectedItem = listAddOn.value.find(
    (a) => a.id === selectedAddOnId.value
  );
  const deletedItem = existingDeleted(selectedItem.id);

  if (
    selectedItem &&
    !addedAddOns.value.some((a) => a.id === selectedItem.value)
  ) {
    addedAddOns.value.push({
      id: selectedItem.id,
      name: selectedItem.name,
      is_active: true,
      options_count: selectedItem.add_on_item_count,
      ...(props.barang_id
        ? {
            ...(deletedItem?.id === selectedItem.id
              ? {
                  id_add_on_link: deletedItem.id_add_on_link,
                }
              : {
                  //   id_add_on_link: selectedItem.id,
                }),
            status: deletedItem?.id === selectedItem.id ? "N" : "A",
            id_add_on_group: selectedItem.id,
            position: unique,
          }
        : {
            id: selectedItem.id,
            position: unique,
          }),
    });
    selectedAddOnId.value = null;
  }
}

function existingDeleted(id) {
  const found = deletedAddOns.value.find((a) => a.id === id);
  if (found) {
    deletedAddOns.value = deletedAddOns.value.filter((a) => a.id !== id);
  }
  return found || null;
}

function handleDeleteAddOn(addonId) {
  if (props.barang_id) {
    deletedAddOns.value = [
      ...deletedAddOns.value,
      ...addedAddOns.value
        .filter((a) => a.id === addonId)
        .map((a) => ({ ...a, status: "D" })),
    ];
  }
  addedAddOns.value = addedAddOns.value.filter((a) => a.id !== addonId);
  if (selectedAddOnId.value === addonId) {
    selectedAddOnId.value = null;
  }
}

function handleSubmit(e) {
  e.preventDefault();

  formRef.value?.validate((errors) => {
    if (!errors) {
      props.barang_id ? putData() : addNewData();
    } else {
      message.error("Mohon lengkapi semua inputan!");
    }
  });
}

function addNewData() {
  btnLoading.value = true;
  if (addedAddOns.value.length > 0) {
    formValue.has_addon = true;
    formValue.add_on = addedAddOns.value;
  } else {
    formValue.has_addon = false;
    formValue.add_on = [];
  }
  formValue.harga = Number(formValue.harga);
  const dataSend = new FormData();
  dataSend.append("data_barang", JSON.stringify(formValue));
  if (uploadedFile.value) {
    dataSend.append("gambar", uploadedFile.value);
  }
  store
    .dispatch("barang/postDataBarang", dataSend)
    .then((response) => {
      message.success(response.meta.message);
      closeDialog();
    })
    .catch((error) => {
      message.error(error.message);
    })
    .finally(() => {
      btnLoading.value = false;
    });
}

function putData() {
  btnLoading.value = true;
  if (addedAddOns.value.length > 0) {
    formValue.has_addon = true;
    formValue.add_on = [...addedAddOns.value, ...deletedAddOns.value];
  } else {
    formValue.has_addon = false;
    formValue.add_on = [];
  }
  formValue.harga = Number(formValue.harga);
  formValue.as_addon = false;
  formValue.has_variant = false;
  formValue.variant_remake = false;
  formValue.variant_clear = false;
  formValue.variant_change = false;
  const dataSend = new FormData();
  dataSend.append("data_barang", JSON.stringify(formValue));
  if (uploadedFile.value) {
    dataSend.append("gambar", uploadedFile.value);
  }
  store
    .dispatch("barang/putDataBarang", dataSend)
    .then((response) => {
      message.success(response.meta.message);
      closeDialog();
    })
    .catch((error) => {
      message.error(error.message);
    })
    .finally(() => {
      btnLoading.value = false;
    });
}

function deleteData() {
  if (props.barang_id) {
    btnLoading.value = true;
    console.log(props.barang_id);
    const dataSend = new FormData();
    dataSend.append("item", props.barang_id);
    store
      .dispatch("barang/deleteBarang", dataSend)
      .then((response) => {
        message.success(response.meta.message);
        closeDialog();
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        btnLoading.value = false;
      });
  } else {
    message.error("Tidak ada barang yang akan dihapus!");
  }
}

function openDialog() {
  showModal.value = true;
  resetValue();
}

function closeDialog() {
  showModal.value = false;
  resetValue();
  emit("closed");
}

function resetValue() {
  formValue.nama_barang = null;
  formValue.deskripsi = null;
  formValue.kategori = null;
  formValue.harga = null;
  formValue.sku = null;
  formValue.unit = null;
  formValue.has_variant = false;
  formValue.as_addon = false;
  formValue.has_addon = false;
  formValue.add_on = [];

  selectedAddOnId.value = null;
  addedAddOns.value = [];
  deletedAddOns.value = [];
  isDescriptionOpen.value = false;
  uploadedFile.value = null;
  filePreviewUrl.value = null;
}

defineExpose({
  open: openDialog,
  showModal,
});
</script>