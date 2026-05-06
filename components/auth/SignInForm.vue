<template>
  <form novalidate class="sign-in-form" aria-label="Sign in" @submit.prevent="handleSubmit">
    <div class="field">
      <label for="signin-email">Email</label>
      <input
        id="signin-email"
        ref="emailInput"
        v-model="form.email"
        name="email"
        type="email"
        autocomplete="email"
        required
        :aria-invalid="errors.email ? 'true' : 'false'"
        :aria-describedby="errors.email ? 'signin-email-error' : undefined"
        @input="errors.email = ''"
      />
      <p v-if="errors.email" id="signin-email-error" class="field-error">{{ errors.email }}</p>
    </div>

    <div class="field">
      <label for="signin-password">Password</label>
      <input
        id="signin-password"
        ref="passwordInput"
        v-model="form.password"
        name="password"
        type="password"
        autocomplete="current-password"
        required
        :aria-invalid="errors.password ? 'true' : 'false'"
        :aria-describedby="errors.password ? 'signin-password-error' : undefined"
        @input="errors.password = ''"
      />
      <p v-if="errors.password" id="signin-password-error" class="field-error">{{ errors.password }}</p>
    </div>

    <div class="row">
      <label class="remember">
        <input v-model="form.remember" name="remember" type="checkbox" />
        Remember me
      </label>
      <span class="dim">Forgot password? (coming soon)</span>
    </div>

    <p v-if="formError" class="field-error" role="alert">{{ formError }}</p>

    <button type="submit" class="submit" :disabled="loading">
      {{ loading ? 'Signing in...' : 'Sign in' }}
    </button>

    <p class="signup">
      New to StaySuite?
      <NuxtLink to="/authentication/signUp">Create an account</NuxtLink>
    </p>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';
import axios from 'axios';
import { useAuthStore } from '@/store/auth';
import { useToastStore } from '@/store/toast';
import { useRouter } from 'vue-router';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const { login } = useAuthStore();
const { show: showToast } = useToastStore();
const router = useRouter();

const form = reactive({ email: '', password: '', remember: false });
const errors = reactive({ email: '', password: '' });
const formError = ref('');
const loading = ref(false);
const emailInput = ref(null);
const passwordInput = ref(null);

function validate() {
  const email = form.email.trim();
  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email, like name@example.com.';
  else errors.email = '';
  errors.password = form.password ? '' : 'Enter your password.';
  return !errors.email && !errors.password;
}

async function handleSubmit() {
  formError.value = '';
  if (!validate()) {
    if (errors.email) emailInput.value?.focus();
    else passwordInput.value?.focus();
    return;
  }

  loading.value = true;
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_REACT_APP_API_BASE_URL}/air-bnb/auth/login`,
      { email: form.email.trim(), password: form.password }
    );
    await login(response.data.token);
    showToast('Login successful! Navigating to profile.');
    router.push('/authentication/profile');
  } catch {
    formError.value = 'Sign-in failed. Check your email and password and try again.';
    showToast('Login failed, No Account Found 😢');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.sign-in-form {
  display: grid;
  gap: 14px;
  font-family: var(--font);
  color: var(--ink);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-size: 15px;
  font-weight: 600;
}

input[type='email'],
input[type='password'] {
  width: 100%;
  padding: 10px 12px;
  font: inherit;
  font-size: 16px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 7px;
}

input[aria-invalid='true'] {
  border-color: var(--danger);
}

input:focus-visible,
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: 2px;
}

.field-error {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--danger);
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 15px;
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 400;
}

.remember input {
  width: 16px;
  height: 16px;
  accent-color: var(--brand);
}

.dim,
.signup {
  color: var(--dim);
  font-size: 15px;
}

.signup {
  margin: 0;
}

.signup a {
  color: var(--brand);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.submit {
  justify-self: start;
  padding: 12px 24px;
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  color: var(--card);
  background: var(--ink);
  border: 0;
  border-radius: 10px;
  cursor: pointer;
}

.submit:hover:not(:disabled) {
  background: var(--brand);
}

.submit:disabled {
  opacity: 0.6;
  cursor: progress;
}
</style>
