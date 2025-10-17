<template>
  <n-modal
    v-model:show="showModal"
    preset="card"
    title="Nama Barang"
    style="width: 800px"
  ></n-modal>
</template>

<script setup>
import { reactive, ref } from "vue";
import { NModal, NForm, NFormItem, NInput, useMessage } from "naive-ui";

const message = useMessage();
const showModal = ref(false);
const emit = defineEmits(["closed"]);
const formRef = ref(null);
const formValue = reactive({});
const btnValid = ref(true);
const loading = ref(false);
const isDescriptionOpen = ref(false);
const kategoriBarang = ref([]);
const listAddOn = ref([]);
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

function openDialog() {
  showModal.value = true;
}

defineExpose({
  open: openDialog,
});
</script>