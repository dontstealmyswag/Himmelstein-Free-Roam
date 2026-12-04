// Experimental Peacock override for the standard Himmelstein mission.
// Uses the existing free-roam scene and normal mission objective format.
// This does not change the original mission JSON on disk.
module.exports = function himmelsteinMissionOverride(controller) {
    const mission = {
    "Data": {
        "EnableSaving": false,
        "Objectives": [
            {
                "Type": "statemachine",
                "Id": "8827d066-bce2-41d7-9f93-5a5553818716",
                "BriefingText": {
                    "$loc": {
                        "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                        "data": "$($repository d81e6d6c-d10b-4ee3-b313-b4e296464e87).Name"
                    }
                },
                "HUDTemplate": {
                    "display": {
                        "$loc": {
                            "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                            "data": "$($repository d81e6d6c-d10b-4ee3-b313-b4e296464e87).Name"
                        }
                    }
                },
                "Category": "primary",
                "Definition": {
                    "Scope": "Hit",
                    "Context": {
                        "Targets": [
                            "d81e6d6c-d10b-4ee3-b313-b4e296464e87"
                        ]
                    },
                    "States": {
                        "Start": {
                            "Kill": [
                                {
                                    "Condition": {
                                        "$eq": [
                                            "$Value.RepositoryId",
                                            "d81e6d6c-d10b-4ee3-b313-b4e296464e87"
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            ]
                        }
                    }
                }
            },
            {
                "Type": "statemachine",
                "Id": "8728f6e5-f948-4c9a-88c4-533f49ed148f",
                "BriefingText": {
                    "$loc": {
                        "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                        "data": "$($repository b5a423f5-7f02-4ddc-8dc6-fdb64c1ebfcf).Name"
                    }
                },
                "HUDTemplate": {
                    "display": {
                        "$loc": {
                            "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                            "data": "$($repository b5a423f5-7f02-4ddc-8dc6-fdb64c1ebfcf).Name"
                        }
                    }
                },
                "Category": "primary",
                "Definition": {
                    "Scope": "Hit",
                    "Context": {
                        "Targets": [
                            "b5a423f5-7f02-4ddc-8dc6-fdb64c1ebfcf"
                        ]
                    },
                    "States": {
                        "Start": {
                            "Kill": [
                                {
                                    "Condition": {
                                        "$eq": [
                                            "$Value.RepositoryId",
                                            "b5a423f5-7f02-4ddc-8dc6-fdb64c1ebfcf"
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            ]
                        }
                    }
                }
            },
            {
                "Type": "statemachine",
                "Id": "29a2faea-4224-4f03-bf97-c1214e97f858",
                "BriefingText": {
                    "$loc": {
                        "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                        "data": "$($repository a95228f3-14ac-4305-8993-24a7f73ec4b6).Name"
                    }
                },
                "HUDTemplate": {
                    "display": {
                        "$loc": {
                            "key": "UI_CONTRACT_GENERAL_OBJ_KILL",
                            "data": "$($repository a95228f3-14ac-4305-8993-24a7f73ec4b6).Name"
                        }
                    }
                },
                "Category": "primary",
                "Definition": {
                    "Scope": "Hit",
                    "Context": {
                        "Targets": [
                            "a95228f3-14ac-4305-8993-24a7f73ec4b6"
                        ]
                    },
                    "States": {
                        "Start": {
                            "Kill": [
                                {
                                    "Condition": {
                                        "$eq": [
                                            "$Value.RepositoryId",
                                            "a95228f3-14ac-4305-8993-24a7f73ec4b6"
                                        ]
                                    },
                                    "Transition": "Success"
                                }
                            ]
                        }
                    }
                }
            }
        ],
        "Bricks": [
            "assembly:/_pro/scenes/missions/hawk/singleplayer_hawk.brick"
        ],
        "GameChangers": [],
        "MandatoryLoadout": [
            {
                "Id": "FIREARMS_HERO_PISTOL_TACTICAL_ICA_19",
                "Properties": {
                    "LoadoutSlot": "concealedweapon",
                    "RepositoryId": "73875794-5a86-410e-84a4-1b5b2f7e5a54"
                }
            },
            {
                "Id": "Firearm_Dartgun_Tranquilizer",
                "Properties": {
                    "LoadoutSlot": "concealedweapon",
                    "RepositoryId": "26b5496d-9a8c-4059-9d69-d8712078a33c"
                }
            },
            {
                "Id": "Firearm_Dartgun_EmeticPoison",
                "Properties": {
                    "LoadoutSlot": "concealedweapon",
                    "RepositoryId": "351c144c-8687-426a-a6f0-c4abd7021062"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Emetic",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "1c50d6e0-11c8-4cbc-be05-f51a8e5013be"
                }
            },
            {
                "Id": "Poisons_Syringe_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "af9ad679-6a7c-4f8e-9700-ceb5e6887666"
                }
            },
            {
                "Id": "Poisons_Syringe_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "af9ad679-6a7c-4f8e-9700-ceb5e6887666"
                }
            },
            {
                "Id": "Poisons_Syringe_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "af9ad679-6a7c-4f8e-9700-ceb5e6887666"
                }
            },
            {
                "Id": "Poisons_Syringe_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "af9ad679-6a7c-4f8e-9700-ceb5e6887666"
                }
            },
            {
                "Id": "Poisons_Syringe_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "af9ad679-6a7c-4f8e-9700-ceb5e6887666"
                }
            },
            {
                "Id": "Poisons_Syringe_Sedative",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "c45e59f4-d8e1-4c37-b079-8b74b1fe9b24"
                }
            },
            {
                "Id": "Poisons_Syringe_Sedative",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "c45e59f4-d8e1-4c37-b079-8b74b1fe9b24"
                }
            },
            {
                "Id": "Poisons_Syringe_Sedative",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "c45e59f4-d8e1-4c37-b079-8b74b1fe9b24"
                }
            },
            {
                "Id": "Poisons_Syringe_Sedative",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "c45e59f4-d8e1-4c37-b079-8b74b1fe9b24"
                }
            },
            {
                "Id": "Poisons_Syringe_Sedative",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "c45e59f4-d8e1-4c37-b079-8b74b1fe9b24"
                }
            },
            {
                "Id": "Poisons_Chloroform_Flask",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "3cf48e44-6e0f-4e4d-9d21-6a4af476118c"
                }
            },
            {
                "Id": "Poisons_Chloroform_Flask",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "3cf48e44-6e0f-4e4d-9d21-6a4af476118c"
                }
            },
            {
                "Id": "Poisons_Chloroform_Flask",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "3cf48e44-6e0f-4e4d-9d21-6a4af476118c"
                }
            },
            {
                "Id": "Poisons_Chloroform_Flask",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "3cf48e44-6e0f-4e4d-9d21-6a4af476118c"
                }
            },
            {
                "Id": "Poisons_Chloroform_Flask",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "3cf48e44-6e0f-4e4d-9d21-6a4af476118c"
                }
            },
            {
                "Id": "Melee_Molotov_Cocktail",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "a83349bf-3d9c-43ec-92ee-c8c98cbeabc1"
                }
            },
            {
                "Id": "Melee_Molotov_Cocktail",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "a83349bf-3d9c-43ec-92ee-c8c98cbeabc1"
                }
            },
            {
                "Id": "Melee_Molotov_Cocktail",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "a83349bf-3d9c-43ec-92ee-c8c98cbeabc1"
                }
            },
            {
                "Id": "Melee_Molotov_Cocktail",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "a83349bf-3d9c-43ec-92ee-c8c98cbeabc1"
                }
            },
            {
                "Id": "Melee_Molotov_Cocktail",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "a83349bf-3d9c-43ec-92ee-c8c98cbeabc1"
                }
            },
            {
                "Id": "Poisons_Remote_Gas_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "ae158afc-2df1-474b-abc8-1e58ed69bb8d"
                }
            },
            {
                "Id": "Poisons_Remote_Gas_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "ae158afc-2df1-474b-abc8-1e58ed69bb8d"
                }
            },
            {
                "Id": "Poisons_Remote_Gas_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "ae158afc-2df1-474b-abc8-1e58ed69bb8d"
                }
            },
            {
                "Id": "Poisons_Remote_Gas_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "ae158afc-2df1-474b-abc8-1e58ed69bb8d"
                }
            },
            {
                "Id": "Poisons_Remote_Gas_Lethal",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "ae158afc-2df1-474b-abc8-1e58ed69bb8d"
                }
            },
            {
                "Id": "Explosives_Explosive_Pen",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "d64f77a8-6271-484a-9450-ad75740ce461"
                }
            },
            {
                "Id": "Explosives_Explosive_Pen",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "d64f77a8-6271-484a-9450-ad75740ce461"
                }
            },
            {
                "Id": "Explosives_Explosive_Pen",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "d64f77a8-6271-484a-9450-ad75740ce461"
                }
            },
            {
                "Id": "Explosives_Explosive_Pen",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "d64f77a8-6271-484a-9450-ad75740ce461"
                }
            },
            {
                "Id": "Explosives_Explosive_Pen",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "d64f77a8-6271-484a-9450-ad75740ce461"
                }
            },
            {
                "Id": "Explosives_Devil_Rubberduck_Remote",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "7e52d861-481c-4f7c-87d2-6211d90586bf"
                }
            },
            {
                "Id": "Explosives_Devil_Rubberduck_Remote",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "7e52d861-481c-4f7c-87d2-6211d90586bf"
                }
            },
            {
                "Id": "Explosives_Devil_Rubberduck_Remote",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "7e52d861-481c-4f7c-87d2-6211d90586bf"
                }
            },
            {
                "Id": "Explosives_Devil_Rubberduck_Remote",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "7e52d861-481c-4f7c-87d2-6211d90586bf"
                }
            },
            {
                "Id": "Explosives_Devil_Rubberduck_Remote",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "7e52d861-481c-4f7c-87d2-6211d90586bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Melee_Shuriken_Bat",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "92330cd4-1bb1-419e-98d3-ef26631504bf"
                }
            },
            {
                "Id": "Tools_Proximity_EMP_Charge",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "047aaf2b-058c-4278-9ed9-bf923e5c3277"
                }
            },
            {
                "Id": "Tools_Proximity_EMP_Charge",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "047aaf2b-058c-4278-9ed9-bf923e5c3277"
                }
            },
            {
                "Id": "Tools_Proximity_EMP_Charge",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "047aaf2b-058c-4278-9ed9-bf923e5c3277"
                }
            },
            {
                "Id": "Tools_Proximity_EMP_Charge",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "047aaf2b-058c-4278-9ed9-bf923e5c3277"
                }
            },
            {
                "Id": "Tools_Proximity_EMP_Charge",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "047aaf2b-058c-4278-9ed9-bf923e5c3277"
                }
            },
            {
                "Id": "Santa_Disguise",
                "Properties": {
                    "LoadoutSlot": "disguise",
                    "RepositoryId": "cfa1b664-599f-434f-90d0-e56ac2d67cf4"
                }
            },
            {
                "Id": "Tools_Screwdriver_Purple",
                "Properties": {
                    "LoadoutSlot": "gear",
                    "RepositoryId": "beb83e04-23d7-41ec-861b-eb014ebe474a"
                }
            }
        ]
    },
    "Metadata": {
        "CreatorUserId": "fadb923c-e6bb-4283-a537-eb4d1150262e",
        "IsPublished": true,
        "Type": "mission",
        "DebriefingVideo": "debriefing_hawk",
        "Location": "LOCATION_AUSTRIA",
        "Title": "The Last Yardbird - Free-roam",
        "CodeName_Hint": "SC_Hawk",
        "ScenePath": "assembly:/_pro/scenes/missions/Hawk/scene_hawk.entity",
        "Description": "Eliminate Dorian Lang, Doris Lee and Guillaume Maison, then leave Himmelstein via an exit. Free-roam mod required.",
        "TileImage": "$($repository dcbdf9f4-b7a8-4456-b0dd-9d9dcc553b74).Image",
        "GroupObjectiveDisplayOrder": [
            {
                "Id": "d81e6d6c-d10b-4ee3-b313-b4e296464e87"
            },
            {
                "Id": "a95228f3-14ac-4305-8993-24a7f73ec4b6"
            },
            {
                "Id": "b5a423f5-7f02-4ddc-8dc6-fdb64c1ebfcf"
            }
        ],
        "Id": "ff9f46cf-00bd-4c12-b887-eac491c3a96d",
        "Entitlements": [
            "LOCATION_AUSTRIA"
        ]
    },
    "UserData": {}
};
    controller.addMission(mission);
    console.log("[Himmelstein Free-roam] Registered default mission override: " + mission.Metadata.Id);
};
