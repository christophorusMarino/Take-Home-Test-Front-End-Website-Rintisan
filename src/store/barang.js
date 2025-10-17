import axios from "axios";
import { token } from "../utils";

export default {
    namespaced: true,

    actions: {
        async getListBarang(_, param) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/list', param, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async getDetailBarang(_, id) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/detail', id, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async getListAddOn(_, body) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/addonlist', body, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        "Content-Type": "application/json",
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async getListKategori(_, body) {
            return new Promise((resolve, reject) => {
                axios.post('v1/management/product/item/category', body, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async updateStatusBarang(_, payload) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/changeitemstatus', payload, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async postDataBarang(_, payload) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/add', payload, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async putDataBarang(_, payload) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/edit', payload, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        async deleteBarang(_, id) {
            return new Promise((resolve, reject) => {
                axios.post('v2/management/product/item/delete', id, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                })
                    .then((response) => {
                        resolve(response.data)
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },
    }
}