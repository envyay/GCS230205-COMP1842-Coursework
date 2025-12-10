<template>
  <div class="test-container">
    <h1>Vocabulary Test</h1>

    <!-- If test not started -->
    <div v-if="!started">
      <p>You will get 10 random vocabulary questions. Score is 10/10.</p>
      <button class="ui button primary" @click="startTest">Start Test</button>
    </div>

    <!-- Test in progress -->
    <div v-else-if="currentQuestionIndex < questions.length">
      <h3>Question {{ currentQuestionIndex + 1 }} / {{ questions.length }}</h3>
      <p class="question">What is the German meaning of: <strong>{{ currentQuestion.english }}</strong>?</p>

      <div class="ui input">
        <input v-model="userAnswer" placeholder="Type your answer here..." @keyup.enter="submitAnswer" />
      </div>

      <button class="ui button green" @click="submitAnswer">Submit</button>
    </div>

    <!-- Test finished -->
    <div v-else>
      <h2>Test Completed!</h2>
      <p>Your score: <strong>{{ score }}/{{ questions.length }}</strong></p>
      <button class="ui button primary" @click="restartTest">Try Again</button>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers'

export default {
  name: 'test',
  data() {
    return {
      allWords: [],
      questions: [],
      currentQuestionIndex: 0,
      userAnswer: '',
      score: 0,
      started: false
    }
  },
  computed: {
    currentQuestion() {
      return this.questions[this.currentQuestionIndex]
    }
  },
  methods: {
    async startTest() {
      this.started = true
      await this.loadWords()
      this.prepareQuestions()
    },

    async loadWords() {
      this.allWords = await api.getWords()
    },

    prepareQuestions() {
      const shuffled = [...this.allWords].sort(() => 0.5 - Math.random())
      this.questions = shuffled.slice(0, 10)
      this.currentQuestionIndex = 0
      this.score = 0
      this.userAnswer = ''
    },

    submitAnswer() {
      const correct = this.currentQuestion.german.trim().toLowerCase()
      const answer = this.userAnswer.trim().toLowerCase()

      if (answer === correct) {
        this.score++
      }

      this.userAnswer = ''
      this.currentQuestionIndex++
    },

    restartTest() {
      this.started = false
      this.questions = []
      this.score = 0
      this.userAnswer = ''
      this.currentQuestionIndex = 0
    }
  }
}
</script>

<style scoped>
.test-container {
  max-width: 600px;
  margin: auto;
}

.question {
  margin-bottom: 10px;
  font-size: 18px;
}
</style>
