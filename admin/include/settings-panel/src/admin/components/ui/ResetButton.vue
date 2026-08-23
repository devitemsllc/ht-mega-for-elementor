<template>
    <button
        type="button"
        :class="buttonClasses"
        v-bind:disabled="resetButton.disabled"
        @click="$emit('resetAlldata')"
    >
        <span class="button-content">
            <span class="button-text">{{resetButton.text}}</span>
        </span>
    </button>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
    name: 'reset-button',
    emits: ['resetAlldata'],
    computed: {
        ...mapGetters(['GET_RESET_BUTTON']),

        resetButton: {
            get() {
                return this.GET_RESET_BUTTON
            }
        },

        buttonClasses() {
            return [
                'reset-button',
                {
                    'is-disabled': this.resetButton.disabled,
                    'is-loading': this.resetButton.loading,
                    [`theme-${this.resetButton.theme || 'default'}`]: true,
                    [this.resetButton.class]: this.resetButton.class
                }
            ]
        }
    }
}
</script>

<style scoped>
.reset-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 54px;
    padding: 8px 20px;
    font-size: 14px;
    font-weight: 500;
    line-height: 30px;
    border-radius: 6px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    background-color: white;
    color: #666666;
    border-color: #d1d5db;
}
.reset-button:hover {
    background-color: #FF6067;
    border-color: #FF6067;
}
.button-content {
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
    z-index: 1;
}

.reset-icon {
    transition: transform 0.3s ease;
}

.reset-button:hover .reset-icon {
    transform: rotate(180deg);
}

.reset-button::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 120%;
    height: 120%;
    background: radial-gradient(circle, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 70%);
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
    transition: transform 0.3s ease-out, opacity 0.2s ease-out;
}

.reset-button:active::after {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
}

/* Themes */
.reset-button.theme-default {
    background-color: white;
    color: #666666;
    border-color: #d1d5db;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.reset-button.theme-default:hover {
    background-color: #FF6067;
    border-color: #FF6067;
    color: white;
}

.reset-button.theme-primary {
    background-color: #3085d6;
    color: white;
    border: none;
    box-shadow: 0 2px 4px rgba(48, 133, 214, 0.2);
}

.reset-button.theme-primary:hover {
    background-color: #2778c4;
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(48, 133, 214, 0.25);
}

.reset-button.theme-danger {
    background-color: #dc3545;
    color: white;
    border: none;
    box-shadow: 0 2px 4px rgba(220, 53, 69, 0.2);
}

.reset-button.theme-danger:hover {
    background-color: #c82333;
    transform: translateY(-1px);
    box-shadow: 0 4px 6px rgba(220, 53, 69, 0.25);
}

/* States */
.reset-button.is-disabled {
    opacity: 0.65;
    cursor: not-allowed;
    pointer-events: none;
}

.reset-button.is-loading {
    color: transparent !important;
}

.reset-button.is-loading::before {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    top: 50%;
    left: 50%;
    margin: -8px 0 0 -8px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: button-loading 0.75s infinite linear;
}

@keyframes button-loading {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
</style>