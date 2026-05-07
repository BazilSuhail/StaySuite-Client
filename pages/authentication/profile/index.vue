<template>
    <main v-if="loading" class="text-center min-h-screen pt-[250px]">
        <Loader />
    </main>
    <main v-else-if="error" class="text-center text-red-700">
        <span class="inline-flex items-center gap-2"><Icon name="fa6-solid:triangle-exclamation" class="text-[1em]" aria-hidden="true" />{{ error }}</span>
    </main>
    <main v-else class="min-h-screen bg-slate-100 text-ink pt-[clamp(112px,9vw,150px)] pb-[calc(var(--sec)*.6)]">
        <div v-if="isEditing" class="wrap lg:w-[90vw] lg:flex lg:space-x-[clamp(32px,4vw,64px)] lg:items-start">
            <!-- Left Section -->
            <div class="lg:w-1/3 mb-6 lg:mb-0">
                <div class="flex justify-between bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <div class="flex flex-col justify-center items-center mb-4">
                        <img :src="`/Avatars/${selectedAvatar || userInfo.profilePicture}.jpg`" alt="Profile Avatar"
                            class="w-24 h-24 rounded-full border border-line shadow-md" />
                        <button type="button" @click="openAvatarModal"
                            class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ml-[10px] mt-[5px]">
                            <Icon name="fa6-solid:camera" class="text-[1em]" aria-hidden="true" />Change Avatar
                        </button>
                        <h2 class="text-[25px] font-medium text-ink">{{ userInfo.username }}</h2>
                        <p
                            class="bg-rose-50 text-rose-700 border border-rose-100 text-center py-[1px] mt-[8px] text-[13px] rounded-[35px] w-[70px]">
                            {{ userInfo.role }}
                        </p>
                    </div>
                    <div class="flex flex-col mr-[25px] items-center justify-center text-dim">
                        <p class="text-[18px]">
                            {{ formatDate(userInfo.createdAt) }}
                        </p>
                        <p class="text-rose-700 font-medium">On AirBnb</p>
                    </div>
                </div>

                <div class="mt-8 bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:circle-check" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />{{ userInfo.fullName?.split(" ")[0] ? userInfo.fullName.split(" ")[0] + "'s" : "Your" }} confirmed information status</h3>
                    <div class="flex items-center space-x-2 mb-2">
                        <Icon name="fa6-solid:circle-check" class="text-green-700 text-[1.05em] shrink-0" aria-hidden="true" />
                        <p class="text-[length:var(--fs-sm)] text-dim leading-relaxed">Phone number: <span class="font-[500]">{{ userInfo.phoneNumber
                            || 'Not Available' }}</span></p>
                    </div>

                    <hr class="my-4" />
                    <div>
                        <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:user-shield" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Verify your identity</h3>
                        <p class="text-[length:var(--fs-sm)] text-dim leading-relaxed mb-4">
                            Before you book or host on Airbnb, you must complete this step.
                        </p>
                        <button class="btn btn-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">
                            Verify Now
                        </button>
                    </div>
                </div>
            </div>

            <!-- Right Section -->
            <div class="lg:flex-1">
                <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <div class="flex items-center justify-between mb-8">
                        <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight"><Icon name="fa6-solid:circle-user" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />About {{ userInfo.fullName.split(" ")[0] }}</h3>
                        <button @click="handleSubmit"
                            class="btn btn-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed"><Icon name="fa6-solid:check" class="text-[1em]" aria-hidden="true" />
                            Done
                        </button>
                    </div>

                </div>

                <div v-if="isAvatarModalOpen"
                    class="fixed inset-0 flex items-center justify-center bg-ink/50 backdrop-blur-xs">
                    <div class="bg-card rounded-[var(--r-lg)] border border-line shadow-[0_24px_64px_-24px_#00000040] p-[clamp(20px,2.4vw,36px)]">
                        <h2 class="text-xl font-medium text-ink mb-4">Select an Avatar</h2>
                        <div class="grid grid-cols-3 lg:grid-cols-4 gap-4">
                            <img v-for="index in 12" :key="index" :src="`/Avatars/${index}.jpg`"
                                :alt="'Avatar ' + index"
                                class="w-24 h-24 rounded-[var(--r-md)] border border-line shadow-md cursor-pointer hover:border-rose-300"
                                @click="selectAvatar(index)" />
                        </div>
                        <button @click="closeAvatarModal"
                            class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 mt-4">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="wrap lg:w-[90vw] lg:flex lg:space-x-[clamp(32px,4vw,64px)] lg:items-start">
            <!-- Left Section -->
            <div class="lg:w-1/3 mb-6 lg:mb-0">
                <div class="flex justify-between bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <div class="flex flex-col items-center justify-center">
                        <img :src="`/avatars/${selectedAvatar || userInfo.profilePicture}.jpg`" alt="Profile Avatar"
                            class="w-24 h-24 rounded-full border border-line shadow-md" />
                        <div class="sm:block hidden">
                            <h2 class="text-[25px] font-medium text-ink">{{ userInfo.username.split(" ")[0] }}</h2>
                            <p
                                class="bg-rose-50 text-rose-700 border border-rose-100 text-center py-[1px] mt-[8px] text-[13px] rounded-[35px] w-[70px]">
                                {{ userInfo.role }}
                            </p>
                        </div>
                    </div>
                    <div class="flex flex-col mr-[25px] items-center justify-center text-dim">
                        <div class="sm:hidden flex items-center">
                            <h2 class="text-[25px] font-medium text-ink">{{ userInfo.username.split(" ")[0] }}</h2>
                            <p
                                class="bg-rose-50 text-rose-700 border border-rose-100 ml-[15px] text-center pb-[1px] text-[length:var(--fs-xs)] rounded-[35px] w-[65px]">
                                {{ userInfo.role }}
                            </p>
                        </div>
                        <p class="text-[15px] sm:text-[18px]">{{ formattedReviewDate }}</p>
                        <p class="text-rose-700 sm:text-[15px] text-[13px] font-medium">On Airbnb</p>
                    </div>
                </div>

                <div class="mt-8 bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:circle-check" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />
                        {{ userInfo.username }}'s confirmed information status
                    </h3>
                    <div v-if="userInfo.phoneNumber" class="flex items-center space-x-2 mb-2">
                        <Icon name="fa6-solid:circle-check" class="text-green-700 text-[1.05em] shrink-0" aria-hidden="true" />
                        <p class="text-[length:var(--fs-sm)] text-dim leading-relaxed">
                            Phone number:
                            <span class="font-[500]">{{ userInfo.phoneNumber }}</span>
                        </p>
                    </div>
                    <div v-else class="flex items-center space-x-2 mb-2">
                        <Icon name="fa6-solid:circle-check" class="text-green-700 text-[1.05em] shrink-0" aria-hidden="true" />
                        <p class="text-[length:var(--fs-sm)] text-dim leading-relaxed">Phone number</p>
                    </div>

                    <hr class="my-4" />
                    <div>
                        <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:user-shield" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Verify your identity</h3>
                        <p class="text-[length:var(--fs-sm)] text-dim leading-relaxed mb-4">
                            Before you book or host on Airbnb, you must complete this step.
                        </p>
                        <button class="btn btn-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50 disabled:cursor-not-allowed">Verify</button>
                    </div>
                </div>
            </div>

            <!-- Right Section -->
            <div class="lg:flex-1">
                <div class="bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <div class="flex items-center justify-between mb-2">
                        <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight"><Icon name="fa6-solid:circle-user" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" /><span
                                class="text-dim text-[16px] sm:text-[18px]">About</span> {{
                                    userInfo.fullName.split(" ")[0] }}</h3>
                        <button @click="toggleEditing"
                            class="btn bg-card text-ink border border-line hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"><Icon name="fa6-solid:user-pen" class="text-[1em]" aria-hidden="true" />Edit
                            profile</button>
                    </div>

                    <div class="h-px bg-line w-full mb-5"></div>

                    <p><span class="font-medium text-dim mr-[4px]">Fullname:</span> {{ userInfo.fullName }}</p>
                    <p><span class="font-medium text-dim mr-[4px]">Email:</span> {{ userInfo.email }}</p>
                    <p><span class="font-medium text-dim mr-[4px]">About:</span> {{ userInfo.about }}</p>
                    <p><span class="font-medium text-dim mr-[4px]">Occupation:</span> {{ userInfo.occupation }}</p>
                    <p>
                        <span class="font-medium text-dim mr-[4px]">Location:</span>
                        {{ userInfo.location.city }}, {{ userInfo.location.country }}
                    </p>
                </div>

                <div class="mt-8 bg-card rounded-[var(--r-md)] border border-line shadow-[var(--shadow)] p-[clamp(20px,2vw,32px)]">
                    <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mb-4"><Icon name="fa6-solid:comment" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Ask Me In:</h3>
                    <div class="list-disc list-inside space-y-2">
                        <p v-for="(language, index) in userInfo.languages" :key="index"
                            class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border text-[length:var(--fs-xs)] font-medium whitespace-nowrap bg-slate-50 text-dim border-line mr-[4px]">
                            {{ language }}
                        </p>
                        <p v-if="!userInfo.languages || userInfo.languages.length === 0" class="text-dim">No
                            languages available.</p>
                    </div>

                    <h3 class="flex items-center gap-2.5 text-ink text-[clamp(1.2rem,1rem+.6vw,1.6rem)] font-medium tracking-[-0.02em] leading-tight mt-8 mb-3"><Icon name="fa6-solid:heart" class="text-rose-600 text-[1.05em] shrink-0" aria-hidden="true" />Interests</h3>
                    <div class="list-disc list-inside space-y-2">
                        <p v-for="(interest, index) in userInfo.interests" :key="index"
                            class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border text-[length:var(--fs-xs)] font-medium whitespace-nowrap bg-slate-50 text-dim border-line mr-[4px]">
                            {{ interest }}
                        </p>
                        <p v-if="!userInfo.interests || userInfo.interests.length === 0" class="text-dim">No
                            interests added.</p>
                    </div>
                    <div class="flex mt-[18px] items-center">
                        <p class="text-ink font-medium">Found Me at:</p>
                        <ul v-if="userInfo.socialLinks" class="list-none mt-[4px] ml-[35px] flex gap-[8px]">
                            <li v-if="userInfo.socialLinks.facebook"
                                class="size-11 rounded-full text-white flex items-center justify-center overflow-hidden bg-rose-600">
                                <NuxtLink :to="userInfo.socialLinks.facebook" target="_blank" rel="noopener noreferrer" class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                    <Icon name="fa:facebook" class="text-[14px]" />
                                </NuxtLink>
                            </li>
                            <li v-if="userInfo.socialLinks.instagram"
                                class="size-11 rounded-full text-white flex items-center justify-center overflow-hidden bg-rose-700">
                                <a :href="userInfo.socialLinks.instagram" target="_blank" rel="noopener noreferrer" class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                    <Icon name="fa:instagram" class="text-[14px]" />
                                </a>
                            </li>
                            <li v-if="userInfo.socialLinks.linkedin"
                                class="size-11 rounded-full text-white flex items-center justify-center overflow-hidden bg-rose-600">
                                <a :href="userInfo.socialLinks.linkedin" target="_blank" rel="noopener noreferrer" class="grid place-items-center size-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                                    <Icon name="fa:linkedin" class="text-[14px]" aria-hidden="true" />
                                </a>
                            </li>
                        </ul>
                        <p v-else>No Social Links Attached</p>
                    </div>

                </div>
            </div>
        </div>

    </main>

</template>

<script>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import Loader from '@/components/Loaders/Loader.vue';

export default {
    components: {
        Loader,
    },
    data() {
        return {
            userInfo: null,
            updatedData: {},
            isEditing: false,
            loading: true,
            error: null,
            // Avatar code
            isAvatarModalOpen: false,
            selectedAvatar: null,

            formFields: [
                { name: 'firstName', label: 'First Name', placeholder: 'Enter your first name' },
                { name: 'lastName', label: 'Last Name', placeholder: 'Enter your last name' },
                { name: 'email', label: 'Email', placeholder: 'Enter your email' },
                // Add more form fields as needed
            ],
        };
    },
    computed: {
        formattedReviewDate() {
            if (!this.userInfo || !this.userInfo.createdAt) return "N/A";

            const reviewDate = new Date(this.userInfo.createdAt);
            const now = new Date();
            const timeDiff = now - reviewDate;

            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const months = Math.floor(days / 30);
            const years = Math.floor(days / 365);

            if (years >= 1) {
                return `${years} year${years > 1 ? "s" : ""} ago`;
            } else if (months >= 1) {
                return `${months} month${months > 1 ? "s" : ""} ago`;
            } else {
                return `${days} day${days > 1 ? "s" : ""} ago`;
            }
        },
    },
    methods: {
        async fetchUserProfile() {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`${useRuntimeConfig().public.apiBase}/air-bnb/profile/user-info`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                this.userInfo = response.data;
                this.loading = false;
            } catch (err) {
                this.error = 'Error fetching profile data';
                this.loading = false;
            }
        },


        handleChange(e) {
            const { name, value } = e.target;
            if (name === 'city' || name === 'country') {
                this.updatedData = {
                    ...this.updatedData,
                    location: {
                        ...this.userInfo.location,
                        ...this.updatedData.location,
                        [name]: value,
                    },
                };
            } else {
                this.updatedData = {
                    ...this.updatedData,
                    [name]: value,
                };
            }
        },

        handleArrayDelete(attribute, value) {
            this.updatedData = {
                ...this.updatedData,
                [attribute]: (this.updatedData[attribute] || this.userInfo[attribute] || []).filter(item => item !== value),
            };
        },

        openAvatarModal() {
            this.isAvatarModalOpen = true;
        },

        closeAvatarModal() {
            this.isAvatarModalOpen = false;
        },

        selectAvatar(index) {
            this.selectedAvatar = index;
            this.closeAvatarModal();
        },

        async handleSubmit(e) {
            e.preventDefault();
            try {
                const token = localStorage.getItem('token');
                const updatedProfile = {
                    ...this.updatedData,
                    profilePicture: this.selectedAvatar || this.userInfo.profilePicture, // Include avatar in profile update
                };
                const response = await axios.put(`${useRuntimeConfig().public.apiBase}/air-bnb/profile/update-info`, updatedProfile, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                this.userInfo = response.data;
                this.isEditing = false;
            } catch (err) {
                this.error = 'Error updating profile data';
            }
        },

        addNewField(attribute) {
            this.updatedData = {
                ...this.updatedData,
                [attribute]: [...(this.updatedData[attribute] || this.userInfo[attribute] || []), ''],
            };
        },

        updateFieldValue(attribute, index, value) {
            const updatedArray = [...(this.updatedData[attribute] || this.userInfo[attribute] || [])];
            updatedArray[index] = value;
            this.updatedData = {
                ...this.updatedData,
                [attribute]: updatedArray,
            };
        },
    },

    mounted() {
        this.fetchUserProfile();
        window.scrollTo(0, 0);
    },
};
</script>
