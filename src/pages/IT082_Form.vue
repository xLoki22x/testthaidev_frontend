<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createQuestion } from '../api'


const router = useRouter()
const text = ref('')
const choiceA = ref('')
const choiceB = ref('')
const choiceC = ref('')
const choiceD = ref('')
const error = ref('')


async function save() {
    error.value = ''
    try {
        if (!text.value.trim()) { error.value = 'กรอกคำถาม'; return }
        await createQuestion({
            text: text.value,
            choiceA: choiceA.value || null,
            choiceB: choiceB.value || null,
            choiceC: choiceC.value || null,
            choiceD: choiceD.value || null,
        })
        router.push('/it-08-1')
    } catch (e) {
        error.value = 'บันทึกไม่สำเร็จ'
    }
}


function cancel() { router.push('/it-08-1') }
</script>


<template>
    <div>
        <h2>IT 08-2 : เพิ่มข้อสอบ</h2>
        <div v-if="error" style="color:red">{{ error }}</div>


        <div style="display:grid; gap:8px; max-width:700px;">
            <label>คำถาม <input v-model="text" placeholder="พิมพ์คำถาม" style="width:100%" /></label>
            <label>ตัวเลือก A <input v-model="choiceA" /></label>
            <label>ตัวเลือก B <input v-model="choiceB" /></label>
            <label>ตัวเลือก C <input v-model="choiceC" /></label>
            <label>ตัวเลือก D <input v-model="choiceD" /></label>
        </div>


        <div style="margin-top:12px; display:flex; gap:8px;">
            <button @click="save">บันทึก</button>
            <button @click="cancel">ยกเลิก</button>
        </div>
    </div>
</template>