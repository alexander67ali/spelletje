input.onButtonPressed(Button.A, function () {
    led.plot(1, 4)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . # #
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . . # # .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        # # . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
})
input.onPinPressed(TouchPin.P1, function () {
    led.unplot(1, 4)
})
basic.forever(function () {
	
})
