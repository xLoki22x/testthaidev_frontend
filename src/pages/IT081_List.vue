<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getQuestions, deleteQuestion } from '../api'

const router = useRouter()
const rows = ref([])
const loading = ref(false)
const error = ref('')

const rowsNormalized = computed(() =>
  rows.value.map(q => {
    const A = q.choiceA ?? q.ChoiceA ?? ''
    const B = q.choiceB ?? q.ChoiceB ?? ''
    const C = q.choiceC ?? q.ChoiceC ?? ''
    const D = q.choiceD ?? q.ChoiceD ?? ''
    const choices = [A,B,C,D].filter(v => typeof v === 'string' && v.trim() !== '')
    return { ...q, choices }
  })
)

async function load() {
  loading.value = true
  error.value = ''
  try {
    rows.value = await getQuestions()
  } finally {
    loading.value = false
  }
}

async function onDelete(id) {
  if (!confirm('ต้องการลบข้อสอบนี้หรือไม่?')) return
  await deleteQuestion(id)
  await load()
}

function goAdd() { router.push('/it-08-2') }
onMounted(load)
</script>

<template>
  <div class="q-list">
    <div class="toolbar"> <button class="btn btn-add" @click="goAdd">เพิ่มข้อสอบ</button> </div>
    <div v-for="(q,index) in rowsNormalized" :key="q.id" class="q-item">
      <div class="q-head">
        <div class="q-title">
          <span class="q-num">{{ index + 1 }}.</span> 
          <span class="q-text">{{ q.text }}</span> <button class="btn btn-del" @click="onDelete(q.id)">ลบ</button>
        </div>
      </div>

      <ul class="choices">
        <li v-for="(c, idx) in q.choices" :key="idx" class="choice">
          <span class="radio" aria-hidden="true"></span>
          <span class="choice-text">{{ c }}</span>
        </li>
      </ul>
    </div>
    <div v-if="!loading && rowsNormalized.length === 0" class="empty">ไม่มีข้อมูล</div>
  </div>
</template>
