<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useToastStore } from '@/store/toast'

const router = useRouter()
const { show: showToast } = useToastStore()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ROLES = ['Guest', 'Host']
const ROLE_ICONS = { Guest: 'fa6-solid:suitcase-rolling', Host: 'fa6-solid:house-user' }
const TEXT_FIELDS = [
  { key: 'fullName', label: 'Full name', type: 'text', autocomplete: 'name', icon: 'fa6-solid:id-card' },
  { key: 'email', label: 'Email', type: 'email', autocomplete: 'email', icon: 'fa6-solid:envelope' },
  { key: 'password', label: 'Password', type: 'password', autocomplete: 'new-password', hint: 'At least 8 characters.', icon: 'fa6-solid:lock' },
  { key: 'confirm', label: 'Confirm password', type: 'password', autocomplete: 'new-password', icon: 'fa6-solid:lock' },
]

const form = reactive({ fullName: '', email: '', password: '', confirm: '', terms: false })
const role = ref('Guest')
const submitted = ref(false)
const loading = ref(false)
const formError = ref('')
const inputs = {}

// Rules ported from drBeen. Keys are inserted in field order, so the first key is the first invalid field.
function validate(v) {
  const e = {}
  if (!v.fullName.trim()) e.fullName = 'Enter your full name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, such as name@example.com.'
  if (!v.password) e.password = 'Enter a password.'
  else if (v.password.length < 8) e.password = 'Password must be at least 8 characters.'
  if (!v.confirm) e.confirm = 'Confirm your password.'
  else if (v.confirm !== v.password) e.confirm = 'Passwords do not match.'
  if (!v.terms) e.terms = 'You must agree to the Terms and Conditions.'
  return e
}

// Errors stay hidden until the first submit attempt, then update live as the user types.
const errors = computed(() => (submitted.value ? validate(form) : {}))

function describedBy(field) {
  const ids = []
  if (field.hint) ids.push(`su-${field.key}-hint`)
  if (errors.value[field.key]) ids.push(`su-${field.key}-error`)
  return ids.join(' ') || undefined
}

async function onSubmit() {
  submitted.value = true
  formError.value = ''
  const firstInvalid = Object.keys(validate(form))[0]
  if (firstInvalid) {
    inputs[firstInvalid].focus()
    return
  }
  loading.value = true
  try {
    await axios.post(`${useRuntimeConfig().public.apiBase}/air-bnb/auth/register`, {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
      role: role.value,
    })
    showToast('Registration successful! 😇')
    router.push('/authentication/signIn')
  } catch (error) {
    formError.value = error.response?.data?.error || error.message
    showToast('Registration failed! ' + formError.value)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="signup" novalidate @submit.prevent="onSubmit">
    <div class="roles" role="group" aria-label="Account type">
      <button
        v-for="r in ROLES"
        :key="r"
        type="button"
        class="role"
        :class="{ active: role === r }"
        :aria-pressed="role === r ? 'true' : 'false'"
        @click="role = r"
      >
        <Icon :name="ROLE_ICONS[r]" class="text-[1.1em]" aria-hidden="true" />{{ r }}
      </button>
    </div>

    <div v-for="f in TEXT_FIELDS" :key="f.key" class="field">
      <label :for="`su-${f.key}`"><Icon :name="f.icon" class="text-dim text-[14px]" aria-hidden="true" />{{ f.label }} <span aria-hidden="true">*</span></label>
      <input
        :id="`su-${f.key}`"
        :ref="(el) => (inputs[f.key] = el)"
        v-model="form[f.key]"
        :name="f.key"
        :type="f.type"
        :autocomplete="f.autocomplete"
        required
        :aria-invalid="errors[f.key] ? 'true' : 'false'"
        :aria-describedby="describedBy(f)"
      />
      <p v-if="f.hint" :id="`su-${f.key}-hint`" class="hint">{{ f.hint }}</p>
      <p v-if="errors[f.key]" :id="`su-${f.key}-error`" class="error"><Icon name="fa6-solid:circle-exclamation" class="text-[14px] shrink-0" aria-hidden="true" />{{ errors[f.key] }}</p>
    </div>

    <div class="field">
      <label class="check">
        <input
          :ref="(el) => (inputs.terms = el)"
          v-model="form.terms"
          type="checkbox"
          name="terms"
          required
          :aria-invalid="errors.terms ? 'true' : 'false'"
          :aria-describedby="errors.terms ? 'su-terms-error' : undefined"
        />
        <span>I agree to the Terms and Conditions <span aria-hidden="true">*</span></span>
      </label>
      <p v-if="errors.terms" id="su-terms-error" class="error"><Icon name="fa6-solid:circle-exclamation" class="text-[14px] shrink-0" aria-hidden="true" />{{ errors.terms }}</p>
    </div>

    <p v-if="formError" role="alert" class="error"><Icon name="fa6-solid:circle-exclamation" class="text-[14px] shrink-0" aria-hidden="true" />{{ formError }}</p>

    <button type="submit" class="submit" :disabled="loading">
      {{ loading ? 'Creating account...' : 'Create account' }}
      <Icon name="fa6-solid:user-plus" class="text-[1em]" aria-hidden="true" />
    </button>

    <p class="switch">
      Already have an account?
      <NuxtLink to="/authentication/signIn">Sign in</NuxtLink>
    </p>
  </form>
</template>

<style scoped>
.signup {
  display: grid;
  gap: 20px;
  width: 100%;
  max-width: 420px;
  font-family: var(--font);
  color: var(--ink);
}

.roles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.role {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 56px;
  padding: 14px 16px;
  border: 2px solid var(--line);
  border-radius: 14px;
  background: var(--card);
  color: var(--ink);
  font: inherit;
  font-size: 16px;
  cursor: pointer;
}

.role.active {
  border-color: var(--brand);
  background: var(--lime-soft);
}

.field {
  display: grid;
  gap: 8px;
}

label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 500;
}

.field input:not([type='checkbox']) {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--card);
  color: var(--ink);
  font: inherit;
  font-size: 16px;
}

input:focus-visible,
button:focus-visible,
a:focus-visible {
  outline: 3px solid var(--lime);
  outline-offset: 2px;
}

.field input[aria-invalid='true'] {
  border-color: var(--danger);
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.check input {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  accent-color: var(--brand);
}

.hint {
  margin: 0;
  font-size: 13px;
  color: var(--dim);
}

.switch {
  margin: 0;
  font-size: 15px;
  color: var(--dim);
}

.switch a {
  color: var(--brand);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.error {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--danger);
}

.submit {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 50px;
  padding: 0 26px;
  border: 0;
  border-radius: 14px;
  background: var(--ink);
  color: var(--paper);
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.submit:hover:not(:disabled) {
  background: var(--brand);
}

.submit:disabled {
  opacity: 0.6;
  cursor: progress;
}

@media (max-width: 480px) {
  .roles {
    grid-template-columns: 1fr;
  }
}
</style>
