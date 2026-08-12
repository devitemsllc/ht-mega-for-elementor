<template>
    <div class="htmega-integrations-skeleton">
        <!-- Header Section -->
        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-content" style="margin-bottom: 35px;">
                    <el-skeleton-item variant="h1" style="width: 200px; margin-bottom: 16px; height:32px;" />
                    <el-skeleton-item variant="text" style="width: 50%; margin-bottom: 10px; height:16px;" />
                    <el-skeleton-item variant="text" style="width: 35%; height:16px;" />
                </div>
            </template>
        </el-skeleton>

        <!-- Google Map API Key Section -->
        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 180px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 350px; margin-bottom: 16px;" />
                    </div>
                    <el-skeleton-item variant="rect" style="width: 350px; height: 38px;" />
                </div>
            </template>
        </el-skeleton>

        <div class="section-gap"></div>

        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 120px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 200px; margin-bottom: 16px;" />
                    </div>
                    <div class="skeleton-select">
                        <el-skeleton-item variant="text" style="width: 50px;" />
                        <div class="select-arrow">▼</div>
                    </div>
                </div>
            </template>
        </el-skeleton>

        <div class="section-gap"></div>

        <!-- Weather Map API Key Section -->
        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 180px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 480px; margin-bottom: 8px;" />
                        <el-skeleton-item variant="text" style="width: 320px; margin-bottom: 16px;" />
                    </div>
                    <el-skeleton-item variant="rect" style="width: 350px; height: 38px;" />
                </div>
            </template>
        </el-skeleton>

        <div class="section-gap"></div>

        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 120px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 200px; margin-bottom: 16px;" />
                    </div>
                    <div class="skeleton-select">
                        <el-skeleton-item variant="text" style="width: 50px;" />
                        <div class="select-arrow">▼</div>
                    </div>
                </div>
            </template>
        </el-skeleton>
        
        <div class="section-gap"></div>

        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 180px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 350px; margin-bottom: 16px;" />
                    </div>
                    <el-skeleton-item variant="rect" style="width: 350px; height: 38px;" />
                </div>
            </template>
        </el-skeleton>

 
        <div class="section-gap"></div>

        <el-skeleton animated>
            <template #template>
                <div class="skeleton-item-group" >
                    <div class="skeleton-item-content">
                        <el-skeleton-item variant="h3" style="width: 120px; margin-bottom: 12px;" />
                        <el-skeleton-item variant="text" style="width: 200px; margin-bottom: 16px;" />
                    </div>
                    <div class="skeleton-select">
                        <el-skeleton-item variant="text" style="width: 50px;" />
                        <div class="select-arrow">▼</div>
                    </div>
                </div>
            </template>
        </el-skeleton>

        <!-- Action Buttons -->
        <div class="skeleton-actions">
            <el-skeleton animated>
                <template #template>
                    <div class="skeleton-item-group">
                        <el-skeleton-item variant="button" style="width: 150px; height: 54px; margin-right: 16px;" />
                        <el-skeleton-item variant="button" style="width: 130px; height: 54px;" />
                    </div>
                </template>
            </el-skeleton>
        </div>
    </div>
</template>

<script setup>
import { ElSkeleton, ElSkeletonItem } from 'element-plus'
</script>

<style scoped>

.section-gap {
    border-top: 1px solid #e5e7eb;
    margin-bottom: 26px;
    margin-top: 15px;
}

.skeleton-item-group {
    display: flex;
    justify-content: space-between;
}
.skeleton-item-content {
    display: flex;
    flex-direction: column;
}
/* Custom skeleton elements */
.skeleton-select {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 350px;
    height: 38px;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 0 16px;
    background: #fff;
}

.select-arrow {
    color: #9ca3af;
    font-size: 12px;
}

.skeleton-actions {
    display: flex;
    justify-content: flex-end;
    padding-top: 30px;
    border-top: 1px solid #e5e7eb;
    margin-top: 15px;
}

/* Responsive Design */
@media (max-width: 768px) {
    .skeleton-select,
    :deep(.el-skeleton__rect) {
        width: 100% !important;
        max-width: 350px;
    }
    
    .skeleton-actions {
        justify-content: center;
    }
    
    :deep(.el-skeleton__text) {
        width: 100% !important;
    }
}

@media (max-width: 480px) {
    
    .skeleton-actions {
        flex-direction: column;
        align-items: stretch;
    }
    
    :deep(.el-skeleton__button) {
        width: 100% !important;
        margin-right: 0 !important;
        margin-bottom: 12px;
    }
    
    :deep(.el-skeleton__button:last-child) {
        margin-bottom: 0;
    }
}

/* Element Plus skeleton customization */
:deep(.el-skeleton__item) {
    background: #e9ecef;
}

:deep(.el-skeleton.is-animated .el-skeleton__item) {
    background: linear-gradient(90deg, #e9ecef 25%, #f8f9fa 37%, #e9ecef 63%);
    background-size: 400% 100%;
    animation: el-skeleton-loading 1.4s ease infinite;
}
</style>