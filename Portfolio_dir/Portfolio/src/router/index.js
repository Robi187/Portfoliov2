import { createRouter, createWebHistory } from 'vue-router'
import Main from '@/views/Main.vue'
import Test from "@/views/Test.vue";

const routes = [
    {
        path: '/',
        name: 'main',
        component: Main
    },
    {
        path: '/test',
        name: 'test',
        component: Test
    }

]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router