let 方角 = 0
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    方角 = input.compassHeading()
    if (0 <= 方角 && 方角 < 45 || 315 <= 方角 && 方角 < 360) {
        basic.showString("N")
    } else {
        basic.clearScreen()
    }
})
