<template>
  <div class="app-settings">
    The Settings Page
    <textarea v-model="textContent"></textarea>
    <p v-if="isTyping">Typing....</p>
  </div>
</template>

<script>
import { ref, watchEffect } from 'vue'
export default {
  name: 'Settings',
  setup() {
    const textContent = ref('')
    const isTyping = ref(false)

    const stop = watchEffect((onInvalidate) => {
      if( textContent.value.length > 0 ) {
        isTyping.value = true
        if( textContent.value.length > 10 ) {
          stop()
        }

        const showTypingStatus = setTimeout(() => {
          isTyping.value = false
        }, 2000)

        onInvalidate(() => {
          clearTimeout(showTypingStatus)
        })

      }
    })
    return {
      textContent,
      isTyping
    }
  },
  data () {
    return {

    };
  }
};
</script>

<style lang="css" scoped>
    
</style>