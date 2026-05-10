const minutesEl = document.getElementById('minutes')
const secondsEl = document.getElementById('seconds')
const startBtn = document.getElementById('startBtn')
const resetBtn = document.getElementById('resetBtn')
const workTab = document.getElementById('workTab')
const breakTab = document.getElementById('breakTab')
const statusEl = document.getElementById('status')
const progressRing = document.getElementById('progressRing')

const CIRCUMFERENCE = 2 * Math.PI * 110
const WORK_TIME = 25 * 60
const BREAK_TIME = 5 * 60

let timeLeft = WORK_TIME
let timerId = null
let isRunning = false
let isWorkMode = true

/* ========== Timer Display ========== */

function formatTime(num) {
  return num.toString().padStart(2, '0')
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  minutesEl.textContent = formatTime(minutes)
  secondsEl.textContent = formatTime(seconds)
  document.title = `${formatTime(minutes)}:${formatTime(seconds)} - 番茄钟`
  updateRing()
}

/* ========== Progress Ring ========== */

function updateRing() {
  const total = isWorkMode ? WORK_TIME : BREAK_TIME
  const progress = total > 0 ? timeLeft / total : 0
  const offset = CIRCUMFERENCE * (1 - progress)
  progressRing.style.strokeDashoffset = offset
  progressRing.setAttribute('stroke', 'url(#' + (isWorkMode ? 'progressGrad' : 'breakProgressGrad') + ')')
}

/* ========== Sound ========== */

function playSound() {
  const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleVMbO4Wv7+WeRAsqWazj8ZpSLQAFvPvxg0s1AAACAL7+8IJPNAAABAC9/vCCUDYAAAQAvf7wg1Q3AAAEAL3+8IRUNwAABAC9/vCFVDcAAAQAvf7whlQ3AAAEAL3+8IdUNwAABAC9/vCIVDcAAAQAvf7wiVQ3AAAEAL3+8IpUNwAABAC9/vCLVDcAAAQAvf7wjFQ3AAAEAL3+8I1UNwAABAC9/vCOVDcAAAQAvf7wj1Q3AAAEAL3+8JBUNwAABAC9/vCRVDcAAAQAvf7wklQ3AAAEAL3+8JNUNwAABAC9/vCUVDcAAAQAvf7wlVQ3AAAEAL3+8JZUNwAABAC9/vCXVDcAAAQA')
  if (audio) audio.play()
}

/* ========== Timer Logic ========== */

function tick() {
  if (timeLeft > 0) {
    timeLeft--
    updateDisplay()
  } else {
    clearInterval(timerId)
    isRunning = false
    startBtn.textContent = '开始'
    startBtn.classList.remove('active')
    document.body.classList.remove('running')
    playSound()
    statusEl.textContent = isWorkMode ? '工作时间结束，休息一下吧！' : '休息结束，继续加油！'
  }
}

function startTimer() {
  if (isRunning) {
    clearInterval(timerId)
    isRunning = false
    startBtn.textContent = '继续'
    startBtn.classList.remove('active')
    document.body.classList.remove('running')
    statusEl.textContent = '已暂停'
  } else {
    isRunning = true
    startBtn.textContent = '暂停'
    startBtn.classList.add('active')
    document.body.classList.add('running')
    statusEl.textContent = ''
    timerId = setInterval(tick, 1000)
  }
}

function resetTimer() {
  clearInterval(timerId)
  isRunning = false
  timeLeft = isWorkMode ? WORK_TIME : BREAK_TIME
  startBtn.textContent = '开始'
  startBtn.classList.remove('active')
  document.body.classList.remove('running')
  statusEl.textContent = ''
  updateDisplay()
}

function switchMode(workMode) {
  clearInterval(timerId)
  isRunning = false
  isWorkMode = workMode
  timeLeft = workMode ? WORK_TIME : BREAK_TIME
  startBtn.textContent = '开始'
  startBtn.classList.remove('active')
  document.body.classList.remove('running')
  statusEl.textContent = ''

  workTab.classList.toggle('active', workMode)
  breakTab.classList.toggle('active', !workMode)
  document.body.classList.toggle('break-mode', !workMode)

  updateDisplay()
}

/* ========== Particles ========== */

function createParticles() {
  const colors = ['rgba(255,90,79,', 'rgba(255,122,69,', 'rgba(255,143,184,', 'rgba(255,255,255,']
  const container = document.getElementById('particles')
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div')
    el.className = 'particle'
    const size = 2 + Math.random() * 4
    el.style.width = size + 'px'
    el.style.height = size + 'px'
    el.style.left = Math.random() * 100 + '%'
    el.style.background = colors[Math.floor(Math.random() * colors.length)] + (0.2 + Math.random() * 0.3) + ')'
    el.style.animationDuration = (12 + Math.random() * 18) + 's'
    el.style.animationDelay = (Math.random() * 12) + 's'
    container.appendChild(el)
  }
}

/* ========== Events ========== */

startBtn.addEventListener('click', startTimer)
resetBtn.addEventListener('click', resetTimer)
workTab.addEventListener('click', () => switchMode(true))
breakTab.addEventListener('click', () => switchMode(false))

/* ========== Init ========== */

createParticles()
updateDisplay()
