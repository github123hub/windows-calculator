import { ref, computed } from 'vue'

export function useCalculator() {
  const displayValue = ref('0')
  const expression = ref('')
  const currentOperator = ref(null)
  const previousValue = ref(null)
  const waitingForOperand = ref(false)

  const inputDigit = (num) => {
    console.log('inputDigit called with:', num)
  }

  const inputDecimal = () => {
    console.log('inputDecimal called')
  }

  const clearAll = () => {
    console.log('clearAll called')
  }

  const clearEntry = () => {
    console.log('clearEntry called')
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