import { defineStore } from "pinia"

export const useProductsStore = defineStore('products', {
    state: function() {
        return {
            products: {
                'iphone': {
                    title: 'iPhone 15',
                    price: 400000
                },
                'samsung': {
                    title: 'Samsung Galaxy',
                    price: 350000
                },
                'xiaomi': {
                    title: 'Xiaomi Redmi',
                    price: 200000
                }
            }
        }
    },
    actions: {
        addProduct(id, title, price) {
            this.products[id] = {
                title: title,
                price: price
            }
        }
    },
    getters: {
        product: function(state) {
            return state.products['iphone'].title
        }
    }
});