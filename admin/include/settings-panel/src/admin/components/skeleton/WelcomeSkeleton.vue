<template>
    <div class="htmega-form-skeleton">
        <el-card 
            class="welcome-card"
            :body-style="{ background: 'linear-gradient(to bottom right, #6b21a8, #8b5cf6)' }"
        >
            <div class="container">
            <!-- Logo Area -->
            <div class="logo-section">
                <el-skeleton animated>
                <template #template>
                    <el-skeleton-item 
                    variant="circle" 
                    class="custom-circle-skeleton"
                    />
                </template>
                </el-skeleton>
            </div>

            <!-- Content Area -->
            <div class="content-section">
                <!-- Title -->
                <el-skeleton animated>
                <template #template>
                    <el-skeleton-item 
                    variant="h1" 
                    class="custom-skeleton-item title-skeleton"
                    />
                </template>
                </el-skeleton>

                <!-- Divider Line -->
                <el-skeleton animated>
                <template #template>
                    <el-skeleton-item 
                    variant="text" 
                    class="custom-skeleton-item divider-skeleton"
                    />
                </template>
                </el-skeleton>

                <!-- Subtitle -->
                <el-skeleton animated :rows="2">
                <template #template>
                    <el-skeleton-item 
                    v-for="i in 2" 
                    :key="i"
                    variant="text" 
                    class="custom-skeleton-item text-skeleton"
                    :style="i === 2 ? 'width: 80%' : ''"
                    />
                </template>
                </el-skeleton>
            </div>
            </div>
        </el-card>
        
        <div class="skeleton-cards-grid">
            <div class="skeleton-card" v-for="n in 3" :key="n">
                <div class="skeleton-card-icon"></div>
                <div class="skeleton-card-title"></div>
                <div class="skeleton-card-text"></div>
                <div class="skeleton-card-button"></div>
            </div>
        </div>
</div>
</template>

<script setup>
import { ElCard, ElSkeleton, ElSkeletonItem } from 'element-plus'
</script>

<style scoped>
.welcome-card {
  border-radius: 12px;
  overflow: hidden;
}

.welcome-card :deep(.el-card__body) {
  padding: 90px 30px;
}

.container {
  display: flex;
  align-items: center;
  gap: 30px;
  margin: 0 auto;
  justify-content: center;
}

.logo-section {
  flex-shrink: 0;
}

.content-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5px;
    max-width: 452px;
}

/* Custom styling for skeleton items */
.custom-circle-skeleton {
  width: 150px !important;
  height: 150px !important;
  background: rgba(255, 255, 255, 0.1) !important;
}

.custom-skeleton-item {
  background: rgba(255, 255, 255, 0.1) !important;
}

.title-skeleton {
  height: 2rem !important;
  width: 75% !important;
}

.divider-skeleton {
  height: 2px !important;
  width: 75% !important;
}

.text-skeleton {
  height: 1.5rem !important;
  margin-top: 0.75rem !important;
}

/* Responsive Design */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  .content-section {
    width: 100%;
  }

  .title-skeleton,
  .text-skeleton {
    margin: 0 auto;
  }

  .divider-skeleton {
    margin: 0 auto;
  }
}

/* Welcome Banner Skeleton */

/* Feature Cards Grid */
.skeleton-cards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    margin-top: 40px;
}

.skeleton-card {
    background: #fff;
    border-radius: 12px;
    padding: 30px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.skeleton-card-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 8px;
    margin-bottom: 20px;
}

.skeleton-card-title {
    height: 24px;
    width: 70%;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 16px;
}

.skeleton-card-text {
    height: 60px;
    width: 100%;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 20px;
}

.skeleton-card-button {
    height: 40px;
    width: 120px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 6px;
}

@keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}
.htmega-form-skeleton {
    padding: 0px;
    min-height: 500px;
}
</style>