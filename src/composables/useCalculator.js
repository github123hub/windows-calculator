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

  const calculate = (firstOperand, secondOperand, operator) => {
    const first = parseFloat(firstOperand)
    const second = parseFloat(secondOperand)

    if (isNaN(first) || isNaN(second)) {
      return 'Error'
    }

    switch (operator) {
      case '+':
        return (first + second).toString()
      case '-':
        return (first - second).toString()
      case '×':
        return (first * second).toString()
      case '÷':
        if (second === 0) {
          return 'Error'
        }
        return (first / second).toString()
      default:
        return secondOperand
    }
  }

  const inputOperator = (op) => {
    const inputValue = displayValue.value

    if (previousValue.value !== null && !waitingForOperand.value) {
      const result = calculate(previousValue.value, inputValue, currentOperator.value)
      displayValue.value = result
      previousValue.value = result
      expression.value = `${previousValue.value} ${op}`
    } else {
      previousValue.value = inputValue
      expression.value = `${inputValue} ${op}`
    }

    currentOperator.value = op
    waitingForOperand.value = true
  }

  const performCalculation = () => {
    if (previousValue.value === null || currentOperator.value === null) {
      return
    }

    const result = calculate(previousValue.value, displayValue.value, currentOperator.value)
    displayValue.value = result
    expression.value = ''
    previousValue.value = null
    currentOperator.value = null
    waitingForOperand.value = true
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
    performCalculation,
    inputPercent,
    inputSquareRoot,
    inputSquare,
    inputReciprocal,
    toggleSign,
    backspace
  }
}