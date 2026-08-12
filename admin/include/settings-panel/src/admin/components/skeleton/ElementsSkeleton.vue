<template>
    <div class="htmega-widget-list-skeleton">
        <!-- Header Section Skeleton -->
        <div class="widget-header-skeleton">
            <div class="header-content">
                <div class="title-skeleton"></div>
                <div class="description-skeleton"></div>
                <div class="description-skeleton short"></div>
            </div>
            <div class="header-buttons">
                <div class="button-skeleton primary"></div>
                <div class="button-skeleton secondary"></div>
            </div>
        </div>

        <!-- Category Title Skeleton -->
        <div class="category-title-skeleton">
            <div class="category-name-skeleton"></div>
        </div>

        <!-- Widget Grid Skeleton -->
        <div class="widget-grid-skeleton">
            <div class="widget-item-skeleton" v-for="n in 18" :key="n">
                <div class="widget-content">
                    <div class="widget-name-skeleton"></div>
                    <div class="widget-icons-skeleton">
                        <div class="icon-skeleton"></div>
                        <div class="icon-skeleton"></div>
                    </div>
                </div>
                <div class="widget-toggle-skeleton">
                    <div class="toggle-switch-skeleton"></div>
                </div>
            </div>
        </div>
        <div class="skeleton-actions">
            <el-skeleton animated>
                <template #template>
                    <div class="skeleton-item-group">
                        <el-skeleton-item variant="button" style="width: 150px; height: 48px; margin-right: 16px;" />
                        <el-skeleton-item variant="button" style="width: 130px; height: 48px;" />
                    </div>
                </template>
            </el-skeleton>
        </div>
    </div>
</template>

<script setup>
// No imports needed for this skeleton component
</script>

<style scoped>

/* Header Section Skeleton */
.widget-header-skeleton {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
}

.header-content {
    flex: 1;
    max-width: 600px;
}

.title-skeleton {
    height: 32px;
    width: 200px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 4px;
    margin-bottom: 16px;
}

.description-skeleton {
    height: 16px;
    width: 100%;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 4px;
    margin-bottom: 8px;
}

.description-skeleton.short {
    width: 70%;
}

.header-buttons {
    display: flex;
    gap: 12px;
    flex-shrink: 0;
}

.button-skeleton {
    height: 30px;
    border-radius: 4px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
}

.button-skeleton.primary {
    width: 100px;
    background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
    background-size: 200% 100%;
}

.button-skeleton.secondary {
    width: 90px;
}

/* Category Title Skeleton */
.category-title-skeleton {
    margin-bottom: 24px;
}

.category-name-skeleton {
    height: 24px;
    width: 150px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 4px;
}

/* Widget Grid Skeleton */
.widget-grid-skeleton {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
}

.widget-item-skeleton {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    background: #fff;
    min-height: 60px;
}

.widget-content {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
}

.widget-name-skeleton {
    height: 18px;
    width: 120px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 4px;
}

.widget-icons-skeleton {
    display: flex;
    gap: 6px;
}

.icon-skeleton {
    width: 16px;
    height: 16px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 2px;
}

.widget-toggle-skeleton {
    flex-shrink: 0;
}

.toggle-switch-skeleton {
    width: 48px;
    height: 24px;
    background: #efefef;
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
    border-radius: 12px;
    position: relative;
}

.toggle-switch-skeleton::after {
    content: '';
    position: absolute;
    top: 2px;
    right: 2px;
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.skeleton-actions {
    display: flex;
    justify-content: flex-end;
    padding-top: 30px;
    border-top: 1px solid #e5e7eb;
    margin-top: 30px;
}
.skeleton-item-group {
    display: flex;
    justify-content: space-between;
}
/* Shimmer Animation */
@keyframes shimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

/* Responsive Design */
@media (max-width: 1024px) {
    .widget-grid-skeleton {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    
    .widget-header-skeleton {
        flex-direction: column;
        gap: 20px;
        align-items: stretch;
    }
    
    .header-buttons {
        justify-content: flex-start;
    }
    
    .widget-grid-skeleton {
        grid-template-columns: 1fr;
        gap: 12px;
    }
    
    .widget-item-skeleton {
        padding: 12px;
    }
    
    .widget-name-skeleton {
        width: 100px;
    }
}

@media (max-width: 480px) {
    .widget-content {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
    
    .widget-icons-skeleton {
        margin-left: 0;
        margin-right: 0;
    }
    
    .widget-item-skeleton {
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
    }
    
    .widget-toggle-skeleton {
        align-self: flex-end;
    }
}

/* Staggered Animation for Better Visual Effect */
.widget-item-skeleton:nth-child(1) .widget-name-skeleton,
.widget-item-skeleton:nth-child(1) .toggle-switch-skeleton {
    animation-delay: 0.1s;
}

.widget-item-skeleton:nth-child(2) .widget-name-skeleton,
.widget-item-skeleton:nth-child(2) .toggle-switch-skeleton {
    animation-delay: 0.2s;
}

.widget-item-skeleton:nth-child(3) .widget-name-skeleton,
.widget-item-skeleton:nth-child(3) .toggle-switch-skeleton {
    animation-delay: 0.3s;
}

.widget-item-skeleton:nth-child(4) .widget-name-skeleton,
.widget-item-skeleton:nth-child(4) .toggle-switch-skeleton {
    animation-delay: 0.4s;
}

.widget-item-skeleton:nth-child(5) .widget-name-skeleton,
.widget-item-skeleton:nth-child(5) .toggle-switch-skeleton {
    animation-delay: 0.5s;
}

.widget-item-skeleton:nth-child(6) .widget-name-skeleton,
.widget-item-skeleton:nth-child(6) .toggle-switch-skeleton {
    animation-delay: 0.6s;
}

/* Hover Effects for Better Interactivity */
.widget-item-skeleton:hover {
    border-color: #d1d5db;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* Loading State Variations */
.widget-item-skeleton:nth-child(odd) .widget-name-skeleton {
    width: 140px;
}

.widget-item-skeleton:nth-child(even) .widget-name-skeleton {
    width: 100px;
}

.widget-item-skeleton:nth-child(3n) .widget-name-skeleton {
    width: 160px;
}
</style>