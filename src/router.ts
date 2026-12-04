import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import FeaturesView from './views/FeaturesView.vue';
import DownloadView from './views/DownloadView.vue';
import ChangelogView from './views/ChangelogView.vue';
import FeedbackView from './views/FeedbackView.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/features', name: 'features', component: FeaturesView },
    { path: '/download', name: 'download', component: DownloadView },
    { path: '/changelog', name: 'changelog', component: ChangelogView },
    { path: '/feedback', name: 'feedback', component: FeedbackView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (savedPosition) return { ...savedPosition, behavior };
    if (to.hash) return { el: to.hash, top: 88, behavior };
    return { left: 0, top: 0, behavior };
  },
});
