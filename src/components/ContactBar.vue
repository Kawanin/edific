<template>
    <div class="contact-bar-container">
        <div class="email-container">
            <div>
                <EmailIcon class="icon"/>
                <span>{{ email }}</span>
            </div>
        </div>
        <div class="telephone-container">
            <div role="button" tabindex="0" @click="openWhatsapp()" @keydown.enter="openWhatsapp()">
                <TelephoneIcon class="icon"/>
                <span>{{ telephone }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import EmailIcon from './icons/EmailIcon.vue'
import TelephoneIcon from './icons/TelephoneIcon.vue'
import { openWhatsapp } from '../utils/whatsapp'

defineProps({
    email: {
        type: String,
        required: true
    },
    telephone: {
        type: String,
        required: true
    },
})
</script>

<style scoped>
.contact-bar-container{
    width: 100%;
    height: 43px;
    display: flex;
    flex-wrap: wrap;
    box-shadow: 0px 0px 29px -16px rgba(0,0,0,0.75);
}
.contact-bar-container > div{
    flex-grow: 1;
    width: 33%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.contact-bar-container > div > div{
    display: flex;
    justify-content: center;
    align-items: center;
    width: fit-content;
    height: 100%;
    padding: 0px 28px;
    
}
.telephone-container{
    cursor: pointer;
}
.icon{
    width: 24px;
    height: 24px;
    margin-right: 10px;
}

@media (max-width: 890px) {
  .contact-bar-container > div{
    width: initial;
  }
  .contact-bar-container > div > div{
    padding: 0px 10px;
    }
}

@media (max-width: 760px) {
    .contact-bar-container{
        flex-direction: column;
        flex-wrap: nowrap;
        height: fit-content
    }
    .contact-bar-container > div > div{
        margin: 9px 0px;
    }
}
</style>

