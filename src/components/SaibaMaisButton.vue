<template>
    <button type="button" @click="openWhatsapp(message)">
        <span>Saiba Mais</span>
    </button>
</template>

<script setup>
import { openWhatsapp } from '../utils/whatsapp'

defineProps({
    message: {
        type: String,
    }
})
</script>


<style scoped>
button{
    border: 0;
    font-size: 16px;
    font-weight: 500;
    text-shadow: 0px 0px 0px rgba(0, 0, 0, 0);
    fill: #fff;
    color: #fff;
    background-color: transparent;
    background-image: linear-gradient(180deg, #30AAB7 0%, #35bac9 100%);
    border-radius: 15px;
    width: fit-content;
    padding: 12px 24px;

    transition: .3s ease-out;
    display: inline-block;
    text-decoration: none;
    cursor: pointer;
}
button:hover{
    transform: translate(0, -8px);
}
</style>
