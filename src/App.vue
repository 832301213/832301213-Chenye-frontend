<script setup>
import { ref, onMounted } from 'vue'
import { fetchAddressBook, addEntry, updateEntry, deleteEntry } from './services/api'

const entries = ref([])
const loading = ref(false)
const error = ref('')

// 新增表单
const addForm = ref({ name: '', phone: '' })

// 编辑弹窗
const isEditOpen = ref(false)
const editForm = ref({ id: null, name: '', phone: '' })

async function loadList() {
  loading.value = true
  error.value = ''
  try {
    entries.value = await fetchAddressBook()
  } catch (e) {
    error.value = e?.message || '加载失败'
  } finally {
    loading.value = false
  }
}

function resetAddForm() {
  addForm.value = { name: '', phone: '' }
}

function resetEditForm() {
  editForm.value = { id: null, name: '', phone: '' }
}

async function submitAdd() {
  if (!addForm.value.name || !addForm.value.phone) {
    alert('姓名与电话不能为空')
    return
  }
  try {
    await addEntry(addForm.value)
    await loadList()
    resetAddForm()
  } catch (e) {
    alert(e?.message || '新增失败')
  }
}

function startEdit(item) {
  editForm.value = { id: item.id, name: item.name, phone: item.phone }
  isEditOpen.value = true
}

function closeEdit() {
  isEditOpen.value = false
  resetEditForm()
}

async function submitEdit() {
  if (!editForm.value.name || !editForm.value.phone) {
    alert('姓名与电话不能为空')
    return
  }
  try {
    await updateEntry(editForm.value)
    await loadList()
    closeEdit()
  } catch (e) {
    alert(e?.message || '保存失败')
  }
}

async function removeItem(id) {
  if (!confirm('确认删除该联系人吗？')) return
  try {
    await deleteEntry(id)
    await loadList()
    if (editForm.value.id === id) closeEdit()
  } catch (e) {
    alert(e?.message || '删除失败')
  }
}

onMounted(loadList)
</script>

<template>
  <div class="container">
    <h1>通讯录</h1>

    <section class="panel">
      <h2>新增联系人</h2>
      <form @submit.prevent="submitAdd" class="form">
        <div class="field">
          <label>姓名</label>
          <input v-model.trim="addForm.name" placeholder="请输入姓名" />
        </div>
        <div class="field">
          <label>电话</label>
          <input v-model.trim="addForm.phone" placeholder="请输入电话" />
        </div>
        <div class="actions">
          <button type="submit">添加</button>
          <button type="button" class="secondary" @click="resetAddForm">重置</button>
        </div>
      </form>
    </section>

    <section class="panel">
      <h2>联系人列表</h2>
      <div v-if="loading" class="hint">加载中...</div>
      <div v-else>
        <div v-if="error" class="error">{{ error }}</div>
        <table class="table" v-if="entries && entries.length">
          <thead>
            <tr>
              <th style="width: 80px">ID</th>
              <th>姓名</th>
              <th>电话</th>
              <th style="width: 180px">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in entries" :key="item.id">
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.phone }}</td>
              <td>
                <button @click="startEdit(item)">编辑</button>
                <button class="danger" @click="removeItem(item.id)">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else class="hint">暂无数据</div>
      </div>
    </section>

    <!-- 编辑弹窗 -->
    <div v-if="isEditOpen" class="modal-overlay" @click.self="closeEdit">
      <div class="modal">
        <div class="modal-header">
          <h3>编辑联系人</h3>
          <button class="icon" @click="closeEdit">✕</button>
        </div>
        <form @submit.prevent="submitEdit" class="modal-form">
          <div class="field">
            <label>姓名</label>
            <input v-model.trim="editForm.name" placeholder="请输入姓名" />
          </div>
          <div class="field">
            <label>电话</label>
            <input v-model.trim="editForm.phone" placeholder="请输入电话" />
          </div>
          <div class="modal-actions">
            <button type="submit">保存修改</button>
            <button type="button" class="secondary" @click="closeEdit">取消</button>
          </div>
        </form>
      </div>
    </div>
  </div>
  
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 16px;
}
h1 {
  margin: 0 0 16px;
  font-size: 24px;
}
.panel {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}
.form {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 12px 16px;
  align-items: end;
}
.field {
  display: flex;
  flex-direction: column;
}
label {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 6px;
}
input {
  height: 34px;
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
}
.actions {
  display: flex;
  gap: 8px;
}
button {
  height: 34px;
  padding: 0 12px;
  border: 1px solid #6366f1;
  background: #6366f1;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}
button.secondary {
  border-color: #9ca3af;
  background: #f3f4f6;
  color: #111827;
}
button.danger {
  border-color: #ef4444;
  background: #ef4444;
}
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  text-align: left;
  padding: 10px 8px;
  border-bottom: 1px solid #e5e7eb;
}
.hint {
  color: #6b7280;
}
.error {
  color: #ef4444;
  margin-bottom: 8px;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
.modal {
  width: 520px;
  max-width: calc(100vw - 32px);
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #e5e7eb;
}
.modal-header .icon {
  background: transparent;
  border: none;
  color: #6b7280;
  font-size: 18px;
}
.modal-form {
  padding: 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 16px;
}
.modal-actions {
  grid-column: 1 / -1;
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
</style>
