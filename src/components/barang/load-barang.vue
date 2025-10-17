<template>
  <div class="p-8 bg-gray-100">
    <div class="flex justify-end mb-4">
      <n-button color="purple" @click="() => openFormDialog(null)">
        <template #icon>
          <Add />
        </template>
        Tambah Barang
      </n-button>
    </div>
    <n-card bordered>
      <div class="flex flex-wrap items-center justify-between mb-4">
        <div
          :class="`flex items-center gap-2 p-2 rounded-lg ${
            checkedRow.length ? 'bg-white' : 'bg-gray-100'
          }`"
        >
          <template v-if="!checkedRow.length">
            <n-button
              v-for="item in statusTabs"
              :key="item.value"
              :color="param.active === item.value ? 'white' : ''"
              class="flex items-center gap-2"
              @click="
                () => {
                  param.active = item.value;
                  param.page = 1;
                }
              "
            >
              <span class="mr-4 text-gray-600">{{ item.label }}</span>
              <span
                class="text-xs font-semibold rounded outline-1 outline-gray-200 text-gray-600 px-2 py-0.5"
              >
                {{ item.count }}
              </span>
            </n-button>
          </template>
          <tempalte v-else>
            <div class="flex flex-wrap gap-6">
              <span>{{ checkedRow.length }} Produk dipilih</span>
              <n-button text @click="changeStatus(0)">
                <span class="text-blue-400 underline underline-offset-2">
                  Nonaktifkan
                </span>
              </n-button>
              <n-button text @click="changeStatus(1)">
                <span class="text-blue-400 underline underline-offset-2">
                  Aktifkan
                </span>
              </n-button>
            </div>
          </tempalte>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-2">
            <n-form-item
              label="Tampilkan"
              label-placement="left"
              class="mb-0 mt-4"
            >
              <n-select
                v-model:value="param.page_count"
                :options="pageOptions"
                style="width: 90px"
                class="mr-2"
              />
              <n-input
                v-model:value="param.search"
                placeholder="Cari barang"
                clearable
                style="width: 250px"
              >
                <template #prefix>
                  <n-icon color="blue">
                    <Search />
                  </n-icon>
                </template>
              </n-input>
            </n-form-item>
          </div>
        </div>
      </div>
      <n-data-table
        :columns="header"
        :data="listData"
        :loading="loading"
        :row-key="rowKey"
        v-model:checked-row-keys="checkedRow"
      />
      <div class="flex justify-end pt-3 border-t border-gray-100">
        <n-pagination
          v-model:page="param.page"
          :page-size="param.page_count"
          :item-count="total"
          :page-slot="6"
          @update:page="handleChangePage"
        />
      </div>
    </n-card>

    <n-message-provider>
      <addBarang
        ref="formDialogRef"
        :barang_id="selectedId"
        @closed="
          () => {
            getDataList();
          }
        "
      />
    </n-message-provider>
  </div>
</template>

<script setup>
import { h, onMounted, reactive, ref, watch } from "vue";
import {
  NMessageProvider,
  NCard,
  NDataTable,
  NImage,
  NSwitch,
  NButton,
  NSelect,
  NInput,
  NFormItem,
  NPagination,
  NIcon,
  NTag,
} from "naive-ui";
import { Search, ChevronUp, Add } from "@vicons/ionicons5";
import store from "../../store";
import { dateFormat, moneyFormat } from "../../utils";
import addBarang from "./add-barang.vue";

const loading = ref(false);
const listData = ref([]);
const rowKey = (row) => row.id;
const total = ref(0);
const param = reactive({
  search: "",
  page_count: 10,
  active: "",
  page: 1,
});
const statusTabs = reactive([
  { label: "Semua Barang", value: "", count: 0 },
  { label: "Aktif", value: 1, count: 0 },
  { label: "Nonaktif", value: 0, count: 0 },
]);
const pageOptions = [
  { label: "5", value: 5 },
  { label: "10", value: 10 },
  { label: "20", value: 20 },
  { label: "50", value: 50 },
];
const checkedRow = ref([]);
const formDialogRef = ref(null);
const selectedId = ref(null);

const header = [
  {
    type: "selection",
  },
  {
    title: "Nama Barang",
    key: "name",
    render(row) {
      return h("div", { class: "flex items-center gap-3" }, [
        h(NImage, {
          src: `https://api.sandbox.kasheer.id/storage/${row.image}`,
          width: 48,
          height: 48,
          class: "rounded-xl bg-gray-100 object-cover",
        }),
        h("div", { class: "flex flex-col" }, [
          h(
            "span",
            {
              class:
                "font-semibold text-sky-800 cursor-pointer hover:underline hover:text-sky-600 transition-colors",
              onClick: () => openFormDialog(row.id),
            },
            row.name
          ),
          h("span", { class: "text-gray-400 text-xs" }, row.sku),
        ]),
        h("div", { class: "flex flex-col gap-2" }, [
          row.variant_item.length > 0 &&
            h(
              NTag,
              {
                bordered: false,
                type: "warning",
                size: "small",
                class: "flex flex-row-reverse",
              },
              {
                default: () => `${row.variant_item.length} Varian`,
                icon: () =>
                  h(
                    NIcon,
                    { size: 14 },
                    {
                      default: () => h(ChevronUp),
                    }
                  ),
              }
            ),
          row.add_on_link_count > 0 &&
            h(
              NTag,
              {
                bordered: false,
                type: "info",
                size: "small",
              },
              `${row.add_on_link_count} Add On`
            ),
        ]),
      ]);
    },
  },
  {
    title: "Harga",
    key: "price",
    render(row) {
      return moneyFormat(row.price);
    },
  },
  {
    title: "Kategori",
    key: "category",
    render(row) {
      return row.category.name;
    },
  },
  {
    title: "Tanggal Diperbaharui",
    key: "updated_at",
    render(row) {
      return dateFormat(row.updated_at);
    },
  },
  {
    title: "Tindakan",
    key: "is_active",
    render(row) {
      return h(NSwitch, {
        value: !!row.is_active,
        class: "pointer-events-none",
      });
    },
  },
];

let timer = null;
watch(
  param,
  (newVal, oldVal) => {
    clearTimeout(timer);

    if (
      newVal.search !== oldVal?.search ||
      newVal.active !== oldVal?.active ||
      newVal.page_count !== oldVal?.page_count
    ) {
      newVal.page = 1;
    }

    if (newVal.search !== oldVal?.search) {
      timer = setTimeout(() => getDataList(), 500);
    } else {
      getDataList();
    }
  },
  { deep: true }
);

watch(
  () => formDialogRef.value?.showModal,
  (newVal, oldVal) => {
    if (oldVal && !newVal) {
      getDataList();
    }
  }
);

function getDataList() {
  loading.value = true;
  store
    .dispatch("barang/getListBarang", param)
    .then((response) => {
      statusTabs[0].count = response.count_all;
      statusTabs[1].count = response.count_active;
      statusTabs[2].count = response.count_non_active;

      listData.value = response.data.data;
      total.value = response.data.total;
    })
    .finally(() => {
      loading.value = false;
    });
  selectedId.value = null;
}

function handleChangePage(page) {
  param.page = page;
}

function changeStatus(state) {
  let status = state ? "ON" : "OFF";
  const idString = checkedRow.value.join("|");
  const payload = {
    id_barang: idString,
    status: status,
  };
  store.dispatch("barang/updateStatusBarang", payload).then(() => {
    getDataList();
    checkedRow.value = [];
  });
}

function openFormDialog(id) {
  if (formDialogRef.value && formDialogRef.value.open) {
    selectedId.value = id ? id : null;
    formDialogRef.value.open();
  }
}

onMounted(() => {
  getDataList();
});
</script>
