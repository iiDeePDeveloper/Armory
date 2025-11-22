Config = {}
QBCore = exports['qb-core']:GetCoreObject()

Config.Jobs = {
    ['police'] = {
        [1] = {
            name = 'radio',
            price = 11,
            grades = { 1, 12 }, -- {Minimum Grade, Maximum Grade}
            category = 'other',
        },
        [2] = {
            name = 'weapon_heavypistol',
            price = 11,
            grades = { 0, 20 },
            category = 'gun',
        },
        [3] = {
            name = "weapon_combatpistol",
            price = 14,
            grades = { 0, 20 },
            category = 'gun',
        },
        [4] = {
            name = "weapon_stungun",
            price = 7,
            grades = { 0, 20 },
            category = 'taser',
        },
        [5] = {
            name = "weapon_nightstick",
            price = 5,
            grades = { 0, 20 },
            category = 'gun',   -- عصا بس محسوبة سلاح
        },
        [6] = {
            name = "pistol_ammo",
            price = 1,
            grades = { 0, 20 },
            category = 'gun',
        },
        [7] = {
            name = "smg_ammo",
            price = 2,
            grades = { 0, 20 },
            category = 'gun',
        },
        [8] = {
            name = "rifle_ammo",
            price = 2,
            grades = { 0, 20 },
            category = 'gun',
        },
        [9] = {
            name = "handcuffs",
            price = 10,
            grades = { 0, 20 },
            category = 'cuff',
        },
        [10] = {
            name = "weapon_flashlight",
            price = 10,
            grades = { 0, 20 },
            category = 'gun',
        },
        [11] = {
            name = "empty_evidence_bag",
            price = 10,
            grades = { 0, 20 },
            category = 'other',
        },
        [12] = {
            name = "police_stormram",
            price = 10,
            grades = { 0, 20 },
            category = 'gun',
        },
        [13] = {
            name = "armor",
            price = 4,
            grades = { 0, 20 },
            category = 'other',
        },
        [14] = {
            name = "diving_gear",
            price = 10,
            grades = { 0, 20 },
            category = 'other',
        },
        [15] = {
            name = "weapon_fireextinguisher",
            price = 17,
            grades = { 0, 20 },
            category = 'gun',
        },
        [16] = {
            name = "weapon_pistol50",
            price = 17,
            grades = { 0, 20 },
            category = 'gun',
        },
        [17] = {
            name = "dslrcamera",
            price = 17,
            grades = { 0, 20 },
            category = 'other',
        },
        [18] = {
            name = "drone_flyer_7",
            price = 65,
            grades = { 0, 20 },
            category = 'other',
        },
        [19] = {
            name = "Tracker",
            price = 200,
            grades = { 0, 20 },
            category = 'other',
        },
        [20] = {
            name = "bodycam",
            price = 15,
            grades = { 0, 20 },
            category = 'other',
        },
        [21] = {
            name = "dashcam",
            price = 15,
            grades = { 0, 20 },
            category = 'other',
        },
        [22] = {
            name = "badge",
            price = 1,
            grades = { 0, 20 },
            category = 'other',
        },
        [23] = {
            name = "evidencebox",
            price = 0,
            grades = { 0, 20 },
            category = 'other',
        },
        [24] = {
            name = "WEAPON_RADARGUN",
            price = 14,
            grades = { 0, 20 },
            category = 'gun',
        },
        [25] = {
            name = "policerank_tablet",
            price = 10,
            grades = { 10, 20 },
            category = 'other',
        },
    },
}

Config.Target = {
    ["policeArmory"] = {
        coords = vector3(456.64, -976.18, 30.25), -- الإحداثيات الجديدة
        name = "policeArmory",
        heading = 286.89,                         -- الهيدنغ الجديد
        info1 = 0.8,
        info2 = 5.4,
        minZ = 29.0,                              -- تقدر تخليها نفس القديم لو تبي
        maxZ = 31.9,
        debugPoly = false,
        distance = 1.5,
        type = "client",
        event = "qb-policeArmory:client:openshop",
        icon = 'fas fa-example',
        label = 'Open Armory',
        job = "police",
        params = { id = 0 },
        canInteract = function(entity)
            return true
        end,
    },
}
