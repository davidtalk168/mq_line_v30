function Left () {
    SL = 10
    for (let index = 0; index < 5; index++) {
        if (SP > 50) {
            SP = SP * 0.9
        } else {
            SP = 50
        }
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, SP)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, SP / SL)
        basic.pause(XN)
        SL += -2
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
            break;
        }
    }
}
function Forward () {
    SP += 10
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, SP)
}
function Right () {
    SR = 10
    for (let index = 0; index < 5; index++) {
        if (SP > 50) {
            SP = SP * 0.9
        } else {
            SP = 50
        }
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, SP / SR)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, SP)
        basic.pause(XN)
        SR += -2
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
            break;
        }
    }
}
function Backward () {
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 35)
    basic.pause(XN)
}
let SL = 0
let SR = 0
let SP = 0
let XN = 0
XN = 0
SP = 0
SR = 1
SL = 1
basic.forever(function () {
    if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
        Forward()
    } else {
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
            Left()
        } else {
            if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
                Right()
            } else {
                if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
                    Backward()
                }
            }
        }
    }
})
basic.forever(function () {
    if (SP > 250) {
        SP = 250
    } else {
        if (SP < 0) {
            SP = 1
        }
    }
    if (SP < 21 && SP > 0) {
        basic.showNumber(0)
    } else {
        if (SP < 41 && SP > 20) {
            basic.showNumber(1)
        } else {
            if (SP < 61 && SP > 40) {
                basic.showNumber(2)
            } else {
                if (SP < 81 && SP > 60) {
                    basic.showNumber(3)
                } else {
                    if (SP < 101 && SP > 80) {
                        basic.showNumber(4)
                    } else {
                        if (SP < 121 && SP > 100) {
                            basic.showNumber(5)
                        } else {
                            if (SP < 141 && SP > 120) {
                                basic.showNumber(6)
                            } else {
                                if (SP < 161 && SP > 140) {
                                    basic.showNumber(7)
                                } else {
                                    if (SP < 181 && SP > 160) {
                                        basic.showNumber(8)
                                    } else {
                                        if (SP < 201 && SP > 180) {
                                            basic.showNumber(9)
                                        } else {
                                            if (SP > 221) {
                                                basic.showString("M")
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
})
