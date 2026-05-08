import { ref, computed } from 'vue'

export function useCalculator() {
  const displayValue = ref('0')
  const expression = ref('')
  const currentOperator = ref(null)
  const previousValue = ref(null)
  const waitingForOperand = ref(false)

  const inputDigit = (num) => {
    if (waitingForOperand.value) {
      displayValue.value = num.toString()
      waitingForOperand.value = false
    } else {
      if (displayValue.value === '0' && num !== '.') {
        displayValue.value = num.toString()
      } else if (displayValue.value.length < 15) {
        displayValue.value += num
      }
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand.value) {
      displayValue.value = '0.'
      waitingForOperand.value = false
      return
    }
    if (!displayValue.value.includes('.')) {
      displayValue.value += '.'
    }
  }

  const clearAll = () => {
    displayValue.value = '0'
    expression.value = ''
    currentOperator.value = null
    previousValue.value = null
    waitingForOperand.value = false
  }

  const clearEntry = () => {
    displayValue.value = '0'
    waitingForOperand.value = false
  }

  const inputOperator = (op) => {
    console.log('inputOperator called with:', op)
  }

  const calculate = () => {
    console.log('calculate called')
  }

  const inputPercent = () => {
    console.log('inputPercent called')
  }

  const inputSquareRoot = () => {
    console.log('inputSquareRoot called')
  }

  const inputSquare = () => {
    console.log('inputSquare called')
  }

  const inputReciprocal = () => {
    console.log('inputReciprocal called')
  }

  const toggleSign = () => {
    console.log('toggleSign called')
  }

  const backspace = () => {
    console.log('backspace called')
  }

  return {
    displayValue,
    expression,
    currentOperator,
    previousValue,
    waitingForOperand,
    inputDigit,
    inputDecimal,
    clearAll,
    clearEntry,
    inputOperator,
    calculate,
    inputPercent,
    inputSquareRoot,
    inputSquare,
    inputReciprocal,
    toggleSign,
    backspace
  }
}