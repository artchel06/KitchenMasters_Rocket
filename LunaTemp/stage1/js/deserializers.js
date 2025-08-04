var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i530 = root || request.c( 'UnityEngine.JointSpring' )
  var i531 = data
  i530.spring = i531[0]
  i530.damper = i531[1]
  i530.targetPosition = i531[2]
  return i530
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i532 = root || request.c( 'UnityEngine.JointMotor' )
  var i533 = data
  i532.m_TargetVelocity = i533[0]
  i532.m_Force = i533[1]
  i532.m_FreeSpin = i533[2]
  return i532
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i534 = root || request.c( 'UnityEngine.JointLimits' )
  var i535 = data
  i534.m_Min = i535[0]
  i534.m_Max = i535[1]
  i534.m_Bounciness = i535[2]
  i534.m_BounceMinVelocity = i535[3]
  i534.m_ContactDistance = i535[4]
  i534.minBounce = i535[5]
  i534.maxBounce = i535[6]
  return i534
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i536 = root || request.c( 'UnityEngine.JointDrive' )
  var i537 = data
  i536.m_PositionSpring = i537[0]
  i536.m_PositionDamper = i537[1]
  i536.m_MaximumForce = i537[2]
  i536.m_UseAcceleration = i537[3]
  return i536
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i538 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i539 = data
  i538.m_Spring = i539[0]
  i538.m_Damper = i539[1]
  return i538
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i540 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i541 = data
  i540.m_Limit = i541[0]
  i540.m_Bounciness = i541[1]
  i540.m_ContactDistance = i541[2]
  return i540
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i542 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i543 = data
  i542.m_ExtremumSlip = i543[0]
  i542.m_ExtremumValue = i543[1]
  i542.m_AsymptoteSlip = i543[2]
  i542.m_AsymptoteValue = i543[3]
  i542.m_Stiffness = i543[4]
  return i542
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i544 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i545 = data
  i544.m_LowerAngle = i545[0]
  i544.m_UpperAngle = i545[1]
  return i544
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i546 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i547 = data
  i546.m_MotorSpeed = i547[0]
  i546.m_MaximumMotorTorque = i547[1]
  return i546
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i548 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i549 = data
  i548.m_DampingRatio = i549[0]
  i548.m_Frequency = i549[1]
  i548.m_Angle = i549[2]
  return i548
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i550 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i551 = data
  i550.m_LowerTranslation = i551[0]
  i550.m_UpperTranslation = i551[1]
  return i550
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i552 = root || new pc.UnityMaterial()
  var i553 = data
  i552.name = i553[0]
  request.r(i553[1], i553[2], 0, i552, 'shader')
  i552.renderQueue = i553[3]
  i552.enableInstancing = !!i553[4]
  var i555 = i553[5]
  var i554 = []
  for(var i = 0; i < i555.length; i += 1) {
    i554.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i555[i + 0]) );
  }
  i552.floatParameters = i554
  var i557 = i553[6]
  var i556 = []
  for(var i = 0; i < i557.length; i += 1) {
    i556.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i557[i + 0]) );
  }
  i552.colorParameters = i556
  var i559 = i553[7]
  var i558 = []
  for(var i = 0; i < i559.length; i += 1) {
    i558.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i559[i + 0]) );
  }
  i552.vectorParameters = i558
  var i561 = i553[8]
  var i560 = []
  for(var i = 0; i < i561.length; i += 1) {
    i560.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i561[i + 0]) );
  }
  i552.textureParameters = i560
  var i563 = i553[9]
  var i562 = []
  for(var i = 0; i < i563.length; i += 1) {
    i562.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i563[i + 0]) );
  }
  i552.materialFlags = i562
  return i552
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i566 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i567 = data
  i566.name = i567[0]
  i566.value = i567[1]
  return i566
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i571 = data
  i570.name = i571[0]
  i570.value = new pc.Color(i571[1], i571[2], i571[3], i571[4])
  return i570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i574 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i575 = data
  i574.name = i575[0]
  i574.value = new pc.Vec4( i575[1], i575[2], i575[3], i575[4] )
  return i574
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i578 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i579 = data
  i578.name = i579[0]
  request.r(i579[1], i579[2], 0, i578, 'value')
  return i578
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i582 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i583 = data
  i582.name = i583[0]
  i582.enabled = !!i583[1]
  return i582
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i585 = data
  i584.name = i585[0]
  i584.width = i585[1]
  i584.height = i585[2]
  i584.mipmapCount = i585[3]
  i584.anisoLevel = i585[4]
  i584.filterMode = i585[5]
  i584.hdr = !!i585[6]
  i584.format = i585[7]
  i584.wrapMode = i585[8]
  i584.alphaIsTransparency = !!i585[9]
  i584.alphaSource = i585[10]
  i584.graphicsFormat = i585[11]
  i584.sRGBTexture = !!i585[12]
  i584.desiredColorSpace = i585[13]
  i584.wrapU = i585[14]
  i584.wrapV = i585[15]
  return i584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i586 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i587 = data
  i586.pivot = new pc.Vec2( i587[0], i587[1] )
  i586.anchorMin = new pc.Vec2( i587[2], i587[3] )
  i586.anchorMax = new pc.Vec2( i587[4], i587[5] )
  i586.sizeDelta = new pc.Vec2( i587[6], i587[7] )
  i586.anchoredPosition3D = new pc.Vec3( i587[8], i587[9], i587[10] )
  i586.rotation = new pc.Quat(i587[11], i587[12], i587[13], i587[14])
  i586.scale = new pc.Vec3( i587[15], i587[16], i587[17] )
  return i586
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i589 = data
  i588.cullTransparentMesh = !!i589[0]
  return i588
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i590 = root || request.c( 'UnityEngine.UI.Image' )
  var i591 = data
  request.r(i591[0], i591[1], 0, i590, 'm_Sprite')
  i590.m_Type = i591[2]
  i590.m_PreserveAspect = !!i591[3]
  i590.m_FillCenter = !!i591[4]
  i590.m_FillMethod = i591[5]
  i590.m_FillAmount = i591[6]
  i590.m_FillClockwise = !!i591[7]
  i590.m_FillOrigin = i591[8]
  i590.m_UseSpriteMesh = !!i591[9]
  i590.m_PixelsPerUnitMultiplier = i591[10]
  request.r(i591[11], i591[12], 0, i590, 'm_Material')
  i590.m_Maskable = !!i591[13]
  i590.m_Color = new pc.Color(i591[14], i591[15], i591[16], i591[17])
  i590.m_RaycastTarget = !!i591[18]
  i590.m_RaycastPadding = new pc.Vec4( i591[19], i591[20], i591[21], i591[22] )
  return i590
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i593 = data
  i592.name = i593[0]
  i592.tagId = i593[1]
  i592.enabled = !!i593[2]
  i592.isStatic = !!i593[3]
  i592.layer = i593[4]
  return i592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i595 = data
  i594.name = i595[0]
  i594.index = i595[1]
  i594.startup = !!i595[2]
  return i594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i597 = data
  i596.position = new pc.Vec3( i597[0], i597[1], i597[2] )
  i596.scale = new pc.Vec3( i597[3], i597[4], i597[5] )
  i596.rotation = new pc.Quat(i597[6], i597[7], i597[8], i597[9])
  return i596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i598 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i599 = data
  i598.enabled = !!i599[0]
  i598.aspect = i599[1]
  i598.orthographic = !!i599[2]
  i598.orthographicSize = i599[3]
  i598.backgroundColor = new pc.Color(i599[4], i599[5], i599[6], i599[7])
  i598.nearClipPlane = i599[8]
  i598.farClipPlane = i599[9]
  i598.fieldOfView = i599[10]
  i598.depth = i599[11]
  i598.clearFlags = i599[12]
  i598.cullingMask = i599[13]
  i598.rect = i599[14]
  request.r(i599[15], i599[16], 0, i598, 'targetTexture')
  i598.usePhysicalProperties = !!i599[17]
  i598.focalLength = i599[18]
  i598.sensorSize = new pc.Vec2( i599[19], i599[20] )
  i598.lensShift = new pc.Vec2( i599[21], i599[22] )
  i598.gateFit = i599[23]
  i598.commandBufferCount = i599[24]
  i598.cameraType = i599[25]
  return i598
}

Deserializers["CameraAspectFitter"] = function (request, data, root) {
  var i600 = root || request.c( 'CameraAspectFitter' )
  var i601 = data
  request.r(i601[0], i601[1], 0, i600, 'targetSprite')
  return i600
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i603 = data
  i602.enabled = !!i603[0]
  request.r(i603[1], i603[2], 0, i602, 'sharedMaterial')
  var i605 = i603[3]
  var i604 = []
  for(var i = 0; i < i605.length; i += 2) {
  request.r(i605[i + 0], i605[i + 1], 2, i604, '')
  }
  i602.sharedMaterials = i604
  i602.receiveShadows = !!i603[4]
  i602.shadowCastingMode = i603[5]
  i602.sortingLayerID = i603[6]
  i602.sortingOrder = i603[7]
  i602.lightmapIndex = i603[8]
  i602.lightmapSceneIndex = i603[9]
  i602.lightmapScaleOffset = new pc.Vec4( i603[10], i603[11], i603[12], i603[13] )
  i602.lightProbeUsage = i603[14]
  i602.reflectionProbeUsage = i603[15]
  i602.color = new pc.Color(i603[16], i603[17], i603[18], i603[19])
  request.r(i603[20], i603[21], 0, i602, 'sprite')
  i602.flipX = !!i603[22]
  i602.flipY = !!i603[23]
  i602.drawMode = i603[24]
  i602.size = new pc.Vec2( i603[25], i603[26] )
  i602.tileMode = i603[27]
  i602.adaptiveModeThreshold = i603[28]
  i602.maskInteraction = i603[29]
  i602.spriteSortPoint = i603[30]
  return i602
}

Deserializers["GameManager"] = function (request, data, root) {
  var i608 = root || request.c( 'GameManager' )
  var i609 = data
  request.r(i609[0], i609[1], 0, i608, 'endPanel')
  request.r(i609[2], i609[3], 0, i608, 'failPanel')
  request.r(i609[4], i609[5], 0, i608, 'endPanel2')
  i608.end = !!i609[6]
  request.r(i609[7], i609[8], 0, i608, 'hand')
  i608.enableSound = !!i609[9]
  request.r(i609[10], i609[11], 0, i608, 'startClickHandler')
  request.r(i609[12], i609[13], 0, i608, 'mainCanvas')
  request.r(i609[14], i609[15], 0, i608, 'gamePlayCanvas')
  request.r(i609[16], i609[17], 0, i608, 'currentlyDragged')
  i608.isAnimating = !!i609[18]
  request.r(i609[19], i609[20], 0, i608, 'niceMatch')
  request.r(i609[21], i609[22], 0, i608, 'noMatch')
  request.r(i609[23], i609[24], 0, i608, 'gamePlayPanel1')
  request.r(i609[25], i609[26], 0, i608, 'gamePlayPanel2')
  request.r(i609[27], i609[28], 0, i608, 'gamePlayPanel3')
  request.r(i609[29], i609[30], 0, i608, 'gamePlayPanel4')
  request.r(i609[31], i609[32], 0, i608, 'gamePlayPanel5')
  request.r(i609[33], i609[34], 0, i608, 'gamePlayPanel6')
  request.r(i609[35], i609[36], 0, i608, 'gamePlayPanel7')
  request.r(i609[37], i609[38], 0, i608, 'gamePlayPanel8')
  request.r(i609[39], i609[40], 0, i608, 'currentGamePlayPanel')
  request.r(i609[41], i609[42], 0, i608, 'startBtn')
  i608.level = i609[43]
  i608.score = i609[44]
  request.r(i609[45], i609[46], 0, i608, 'scoreTxt')
  request.r(i609[47], i609[48], 0, i608, 'RockParticle')
  request.r(i609[49], i609[50], 0, i608, 'snake')
  i608.currentScore = i609[51]
  return i608
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i611 = data
  i610.enabled = !!i611[0]
  i610.planeDistance = i611[1]
  i610.referencePixelsPerUnit = i611[2]
  i610.isFallbackOverlay = !!i611[3]
  i610.renderMode = i611[4]
  i610.renderOrder = i611[5]
  i610.sortingLayerName = i611[6]
  i610.sortingOrder = i611[7]
  i610.scaleFactor = i611[8]
  request.r(i611[9], i611[10], 0, i610, 'worldCamera')
  i610.overrideSorting = !!i611[11]
  i610.pixelPerfect = !!i611[12]
  i610.targetDisplay = i611[13]
  i610.overridePixelPerfect = !!i611[14]
  return i610
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i612 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i613 = data
  i612.m_UiScaleMode = i613[0]
  i612.m_ReferencePixelsPerUnit = i613[1]
  i612.m_ScaleFactor = i613[2]
  i612.m_ReferenceResolution = new pc.Vec2( i613[3], i613[4] )
  i612.m_ScreenMatchMode = i613[5]
  i612.m_MatchWidthOrHeight = i613[6]
  i612.m_PhysicalUnit = i613[7]
  i612.m_FallbackScreenDPI = i613[8]
  i612.m_DefaultSpriteDPI = i613[9]
  i612.m_DynamicPixelsPerUnit = i613[10]
  i612.m_PresetInfoIsWorld = !!i613[11]
  return i612
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i614 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i615 = data
  i614.m_IgnoreReversedGraphics = !!i615[0]
  i614.m_BlockingObjects = i615[1]
  i614.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i615[2] )
  return i614
}

Deserializers["CanvasGroupAnimator"] = function (request, data, root) {
  var i616 = root || request.c( 'CanvasGroupAnimator' )
  var i617 = data
  i616.notCloud = !!i617[0]
  request.r(i617[1], i617[2], 0, i616, 'canvasGroup')
  i616.animateFade = !!i617[3]
  i616.triggerOnStart = !!i617[4]
  i616.isLooping = !!i617[5]
  i616.fadeTo = i617[6]
  i616.fadeDuration = i617[7]
  i616.fadeEaseType = i617[8]
  return i616
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i618 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i619 = data
  i618.m_Alpha = i619[0]
  i618.m_Interactable = !!i619[1]
  i618.m_BlocksRaycasts = !!i619[2]
  i618.m_IgnoreParentGroups = !!i619[3]
  i618.enabled = !!i619[4]
  return i618
}

Deserializers["PromtPopUp"] = function (request, data, root) {
  var i620 = root || request.c( 'PromtPopUp' )
  var i621 = data
  i620.DestroyGameObject = !!i621[0]
  return i620
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i622 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i623 = data
  i622.m_hasFontAssetChanged = !!i623[0]
  request.r(i623[1], i623[2], 0, i622, 'm_baseMaterial')
  i622.m_maskOffset = new pc.Vec4( i623[3], i623[4], i623[5], i623[6] )
  i622.m_text = i623[7]
  i622.m_isRightToLeft = !!i623[8]
  request.r(i623[9], i623[10], 0, i622, 'm_fontAsset')
  request.r(i623[11], i623[12], 0, i622, 'm_sharedMaterial')
  var i625 = i623[13]
  var i624 = []
  for(var i = 0; i < i625.length; i += 2) {
  request.r(i625[i + 0], i625[i + 1], 2, i624, '')
  }
  i622.m_fontSharedMaterials = i624
  request.r(i623[14], i623[15], 0, i622, 'm_fontMaterial')
  var i627 = i623[16]
  var i626 = []
  for(var i = 0; i < i627.length; i += 2) {
  request.r(i627[i + 0], i627[i + 1], 2, i626, '')
  }
  i622.m_fontMaterials = i626
  i622.m_fontColor32 = UnityEngine.Color32.ConstructColor(i623[17], i623[18], i623[19], i623[20])
  i622.m_fontColor = new pc.Color(i623[21], i623[22], i623[23], i623[24])
  i622.m_enableVertexGradient = !!i623[25]
  i622.m_colorMode = i623[26]
  i622.m_fontColorGradient = request.d('TMPro.VertexGradient', i623[27], i622.m_fontColorGradient)
  request.r(i623[28], i623[29], 0, i622, 'm_fontColorGradientPreset')
  request.r(i623[30], i623[31], 0, i622, 'm_spriteAsset')
  i622.m_tintAllSprites = !!i623[32]
  request.r(i623[33], i623[34], 0, i622, 'm_StyleSheet')
  i622.m_TextStyleHashCode = i623[35]
  i622.m_overrideHtmlColors = !!i623[36]
  i622.m_faceColor = UnityEngine.Color32.ConstructColor(i623[37], i623[38], i623[39], i623[40])
  i622.m_fontSize = i623[41]
  i622.m_fontSizeBase = i623[42]
  i622.m_fontWeight = i623[43]
  i622.m_enableAutoSizing = !!i623[44]
  i622.m_fontSizeMin = i623[45]
  i622.m_fontSizeMax = i623[46]
  i622.m_fontStyle = i623[47]
  i622.m_HorizontalAlignment = i623[48]
  i622.m_VerticalAlignment = i623[49]
  i622.m_textAlignment = i623[50]
  i622.m_characterSpacing = i623[51]
  i622.m_wordSpacing = i623[52]
  i622.m_lineSpacing = i623[53]
  i622.m_lineSpacingMax = i623[54]
  i622.m_paragraphSpacing = i623[55]
  i622.m_charWidthMaxAdj = i623[56]
  i622.m_enableWordWrapping = !!i623[57]
  i622.m_wordWrappingRatios = i623[58]
  i622.m_overflowMode = i623[59]
  request.r(i623[60], i623[61], 0, i622, 'm_linkedTextComponent')
  request.r(i623[62], i623[63], 0, i622, 'parentLinkedComponent')
  i622.m_enableKerning = !!i623[64]
  i622.m_enableExtraPadding = !!i623[65]
  i622.checkPaddingRequired = !!i623[66]
  i622.m_isRichText = !!i623[67]
  i622.m_parseCtrlCharacters = !!i623[68]
  i622.m_isOrthographic = !!i623[69]
  i622.m_isCullingEnabled = !!i623[70]
  i622.m_horizontalMapping = i623[71]
  i622.m_verticalMapping = i623[72]
  i622.m_uvLineOffset = i623[73]
  i622.m_geometrySortingOrder = i623[74]
  i622.m_IsTextObjectScaleStatic = !!i623[75]
  i622.m_VertexBufferAutoSizeReduction = !!i623[76]
  i622.m_useMaxVisibleDescender = !!i623[77]
  i622.m_pageToDisplay = i623[78]
  i622.m_margin = new pc.Vec4( i623[79], i623[80], i623[81], i623[82] )
  i622.m_isUsingLegacyAnimationComponent = !!i623[83]
  i622.m_isVolumetricText = !!i623[84]
  request.r(i623[85], i623[86], 0, i622, 'm_Material')
  i622.m_Maskable = !!i623[87]
  i622.m_Color = new pc.Color(i623[88], i623[89], i623[90], i623[91])
  i622.m_RaycastTarget = !!i623[92]
  i622.m_RaycastPadding = new pc.Vec4( i623[93], i623[94], i623[95], i623[96] )
  return i622
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i628 = root || request.c( 'TMPro.VertexGradient' )
  var i629 = data
  i628.topLeft = new pc.Color(i629[0], i629[1], i629[2], i629[3])
  i628.topRight = new pc.Color(i629[4], i629[5], i629[6], i629[7])
  i628.bottomLeft = new pc.Color(i629[8], i629[9], i629[10], i629[11])
  i628.bottomRight = new pc.Color(i629[12], i629[13], i629[14], i629[15])
  return i628
}

Deserializers["PNGSequenceUIAnimator"] = function (request, data, root) {
  var i630 = root || request.c( 'PNGSequenceUIAnimator' )
  var i631 = data
  var i633 = i631[0]
  var i632 = []
  for(var i = 0; i < i633.length; i += 2) {
  request.r(i633[i + 0], i633[i + 1], 2, i632, '')
  }
  i630.frames = i632
  i630.frameRate = i631[1]
  i630.imgNum = i631[2]
  return i630
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i636 = root || request.c( 'UnityEngine.UI.Button' )
  var i637 = data
  i636.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i637[0], i636.m_OnClick)
  i636.m_Navigation = request.d('UnityEngine.UI.Navigation', i637[1], i636.m_Navigation)
  i636.m_Transition = i637[2]
  i636.m_Colors = request.d('UnityEngine.UI.ColorBlock', i637[3], i636.m_Colors)
  i636.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i637[4], i636.m_SpriteState)
  i636.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i637[5], i636.m_AnimationTriggers)
  i636.m_Interactable = !!i637[6]
  request.r(i637[7], i637[8], 0, i636, 'm_TargetGraphic')
  return i636
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i638 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i639 = data
  i638.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i639[0], i638.m_PersistentCalls)
  return i638
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i640 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i641 = data
  var i643 = i641[0]
  var i642 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i643.length; i += 1) {
    i642.add(request.d('UnityEngine.Events.PersistentCall', i643[i + 0]));
  }
  i640.m_Calls = i642
  return i640
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i646 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i647 = data
  request.r(i647[0], i647[1], 0, i646, 'm_Target')
  i646.m_TargetAssemblyTypeName = i647[2]
  i646.m_MethodName = i647[3]
  i646.m_Mode = i647[4]
  i646.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i647[5], i646.m_Arguments)
  i646.m_CallState = i647[6]
  return i646
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i648 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i649 = data
  request.r(i649[0], i649[1], 0, i648, 'm_ObjectArgument')
  i648.m_ObjectArgumentAssemblyTypeName = i649[2]
  i648.m_IntArgument = i649[3]
  i648.m_FloatArgument = i649[4]
  i648.m_StringArgument = i649[5]
  i648.m_BoolArgument = !!i649[6]
  return i648
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i650 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i651 = data
  i650.m_Mode = i651[0]
  i650.m_WrapAround = !!i651[1]
  request.r(i651[2], i651[3], 0, i650, 'm_SelectOnUp')
  request.r(i651[4], i651[5], 0, i650, 'm_SelectOnDown')
  request.r(i651[6], i651[7], 0, i650, 'm_SelectOnLeft')
  request.r(i651[8], i651[9], 0, i650, 'm_SelectOnRight')
  return i650
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i652 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i653 = data
  i652.m_NormalColor = new pc.Color(i653[0], i653[1], i653[2], i653[3])
  i652.m_HighlightedColor = new pc.Color(i653[4], i653[5], i653[6], i653[7])
  i652.m_PressedColor = new pc.Color(i653[8], i653[9], i653[10], i653[11])
  i652.m_SelectedColor = new pc.Color(i653[12], i653[13], i653[14], i653[15])
  i652.m_DisabledColor = new pc.Color(i653[16], i653[17], i653[18], i653[19])
  i652.m_ColorMultiplier = i653[20]
  i652.m_FadeDuration = i653[21]
  return i652
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i654 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i655 = data
  request.r(i655[0], i655[1], 0, i654, 'm_HighlightedSprite')
  request.r(i655[2], i655[3], 0, i654, 'm_PressedSprite')
  request.r(i655[4], i655[5], 0, i654, 'm_SelectedSprite')
  request.r(i655[6], i655[7], 0, i654, 'm_DisabledSprite')
  return i654
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i656 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i657 = data
  i656.m_NormalTrigger = i657[0]
  i656.m_HighlightedTrigger = i657[1]
  i656.m_PressedTrigger = i657[2]
  i656.m_SelectedTrigger = i657[3]
  i656.m_DisabledTrigger = i657[4]
  return i656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i659 = data
  request.r(i659[0], i659[1], 0, i658, 'animatorController')
  request.r(i659[2], i659[3], 0, i658, 'avatar')
  i658.updateMode = i659[4]
  i658.hasTransformHierarchy = !!i659[5]
  i658.applyRootMotion = !!i659[6]
  var i661 = i659[7]
  var i660 = []
  for(var i = 0; i < i661.length; i += 2) {
  request.r(i661[i + 0], i661[i + 1], 2, i660, '')
  }
  i658.humanBones = i660
  i658.enabled = !!i659[8]
  return i658
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i664 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i665 = data
  request.r(i665[0], i665[1], 0, i664, 'm_FirstSelected')
  i664.m_sendNavigationEvents = !!i665[2]
  i664.m_DragThreshold = i665[3]
  return i664
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i666 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i667 = data
  i666.m_HorizontalAxis = i667[0]
  i666.m_VerticalAxis = i667[1]
  i666.m_SubmitButton = i667[2]
  i666.m_CancelButton = i667[3]
  i666.m_InputActionsPerSecond = i667[4]
  i666.m_RepeatDelay = i667[5]
  i666.m_ForceModuleActive = !!i667[6]
  i666.m_SendPointerHoverToParent = !!i667[7]
  return i666
}

Deserializers["PNGSequenceUIAnimatorGO"] = function (request, data, root) {
  var i668 = root || request.c( 'PNGSequenceUIAnimatorGO' )
  var i669 = data
  var i671 = i669[0]
  var i670 = []
  for(var i = 0; i < i671.length; i += 2) {
  request.r(i671[i + 0], i671[i + 1], 2, i670, '')
  }
  i668.frames = i670
  i668.frameRate = i669[1]
  i668.imgNum = i669[2]
  return i668
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i674 = root || request.c( 'UnityEngine.UI.Slider' )
  var i675 = data
  request.r(i675[0], i675[1], 0, i674, 'm_FillRect')
  request.r(i675[2], i675[3], 0, i674, 'm_HandleRect')
  i674.m_Direction = i675[4]
  i674.m_MinValue = i675[5]
  i674.m_MaxValue = i675[6]
  i674.m_WholeNumbers = !!i675[7]
  i674.m_Value = i675[8]
  i674.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i675[9], i674.m_OnValueChanged)
  i674.m_Navigation = request.d('UnityEngine.UI.Navigation', i675[10], i674.m_Navigation)
  i674.m_Transition = i675[11]
  i674.m_Colors = request.d('UnityEngine.UI.ColorBlock', i675[12], i674.m_Colors)
  i674.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i675[13], i674.m_SpriteState)
  i674.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i675[14], i674.m_AnimationTriggers)
  i674.m_Interactable = !!i675[15]
  request.r(i675[16], i675[17], 0, i674, 'm_TargetGraphic')
  return i674
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i676 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i677 = data
  i676.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i677[0], i676.m_PersistentCalls)
  return i676
}

Deserializers["SliderGrower"] = function (request, data, root) {
  var i678 = root || request.c( 'SliderGrower' )
  var i679 = data
  request.r(i679[0], i679[1], 0, i678, 'slider')
  i678.duration = i679[2]
  i678.playOnStart = !!i679[3]
  return i678
}

Deserializers["EnableClick"] = function (request, data, root) {
  var i680 = root || request.c( 'EnableClick' )
  var i681 = data
  request.r(i681[0], i681[1], 0, i680, 'cov')
  return i680
}

Deserializers["DraggableImage"] = function (request, data, root) {
  var i682 = root || request.c( 'DraggableImage' )
  var i683 = data
  i682.originalPosition = new pc.Vec3( i683[0], i683[1], i683[2] )
  request.r(i683[3], i683[4], 0, i682, 'tileID')
  i682.dragLimit = i683[5]
  request.r(i683[6], i683[7], 0, i682, 'dragLayer')
  return i682
}

Deserializers["PromtPopUp1"] = function (request, data, root) {
  var i684 = root || request.c( 'PromtPopUp1' )
  var i685 = data
  i684.DestroyGameObject = !!i685[0]
  return i684
}

Deserializers["GridManager"] = function (request, data, root) {
  var i686 = root || request.c( 'GridManager' )
  var i687 = data
  var i689 = i687[0]
  var i688 = new (System.Collections.Generic.List$1(Bridge.ns('DraggableImage')))
  for(var i = 0; i < i689.length; i += 2) {
  request.r(i689[i + 0], i689[i + 1], 1, i688, '')
  }
  i686.imageRow = i688
  return i686
}

Deserializers["TaskManager"] = function (request, data, root) {
  var i692 = root || request.c( 'TaskManager' )
  var i693 = data
  return i692
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i694 = root || request.c( 'AudioManager' )
  var i695 = data
  request.r(i695[0], i695[1], 0, i694, 'library')
  i694.sfxPoolSize = i695[2]
  return i694
}

Deserializers["StartClickHandler"] = function (request, data, root) {
  var i696 = root || request.c( 'StartClickHandler' )
  var i697 = data
  return i696
}

Deserializers["ButtonPulse"] = function (request, data, root) {
  var i698 = root || request.c( 'ButtonPulse' )
  var i699 = data
  i698.scaleAmount = i699[0]
  i698.pulseDuration = i699[1]
  return i698
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i700 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i701 = data
  i700.ambientIntensity = i701[0]
  i700.reflectionIntensity = i701[1]
  i700.ambientMode = i701[2]
  i700.ambientLight = new pc.Color(i701[3], i701[4], i701[5], i701[6])
  i700.ambientSkyColor = new pc.Color(i701[7], i701[8], i701[9], i701[10])
  i700.ambientGroundColor = new pc.Color(i701[11], i701[12], i701[13], i701[14])
  i700.ambientEquatorColor = new pc.Color(i701[15], i701[16], i701[17], i701[18])
  i700.fogColor = new pc.Color(i701[19], i701[20], i701[21], i701[22])
  i700.fogEndDistance = i701[23]
  i700.fogStartDistance = i701[24]
  i700.fogDensity = i701[25]
  i700.fog = !!i701[26]
  request.r(i701[27], i701[28], 0, i700, 'skybox')
  i700.fogMode = i701[29]
  var i703 = i701[30]
  var i702 = []
  for(var i = 0; i < i703.length; i += 1) {
    i702.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i703[i + 0]) );
  }
  i700.lightmaps = i702
  i700.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i701[31], i700.lightProbes)
  i700.lightmapsMode = i701[32]
  i700.mixedBakeMode = i701[33]
  i700.environmentLightingMode = i701[34]
  i700.ambientProbe = new pc.SphericalHarmonicsL2(i701[35])
  i700.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i701[36])
  i700.useReferenceAmbientProbe = !!i701[37]
  request.r(i701[38], i701[39], 0, i700, 'customReflection')
  request.r(i701[40], i701[41], 0, i700, 'defaultReflection')
  i700.defaultReflectionMode = i701[42]
  i700.defaultReflectionResolution = i701[43]
  i700.sunLightObjectId = i701[44]
  i700.pixelLightCount = i701[45]
  i700.defaultReflectionHDR = !!i701[46]
  i700.hasLightDataAsset = !!i701[47]
  i700.hasManualGenerate = !!i701[48]
  return i700
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i706 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i707 = data
  request.r(i707[0], i707[1], 0, i706, 'lightmapColor')
  request.r(i707[2], i707[3], 0, i706, 'lightmapDirection')
  return i706
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i708 = root || new UnityEngine.LightProbes()
  var i709 = data
  return i708
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i716 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i717 = data
  var i719 = i717[0]
  var i718 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i719.length; i += 1) {
    i718.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i719[i + 0]));
  }
  i716.ShaderCompilationErrors = i718
  i716.name = i717[1]
  i716.guid = i717[2]
  var i721 = i717[3]
  var i720 = []
  for(var i = 0; i < i721.length; i += 1) {
    i720.push( i721[i + 0] );
  }
  i716.shaderDefinedKeywords = i720
  var i723 = i717[4]
  var i722 = []
  for(var i = 0; i < i723.length; i += 1) {
    i722.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i723[i + 0]) );
  }
  i716.passes = i722
  var i725 = i717[5]
  var i724 = []
  for(var i = 0; i < i725.length; i += 1) {
    i724.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i725[i + 0]) );
  }
  i716.usePasses = i724
  var i727 = i717[6]
  var i726 = []
  for(var i = 0; i < i727.length; i += 1) {
    i726.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i727[i + 0]) );
  }
  i716.defaultParameterValues = i726
  request.r(i717[7], i717[8], 0, i716, 'unityFallbackShader')
  i716.readDepth = !!i717[9]
  i716.isCreatedByShaderGraph = !!i717[10]
  i716.compiled = !!i717[11]
  return i716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i730 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i731 = data
  i730.shaderName = i731[0]
  i730.errorMessage = i731[1]
  return i730
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i736 = root || new pc.UnityShaderPass()
  var i737 = data
  i736.id = i737[0]
  i736.subShaderIndex = i737[1]
  i736.name = i737[2]
  i736.passType = i737[3]
  i736.grabPassTextureName = i737[4]
  i736.usePass = !!i737[5]
  i736.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[6], i736.zTest)
  i736.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[7], i736.zWrite)
  i736.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[8], i736.culling)
  i736.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i737[9], i736.blending)
  i736.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i737[10], i736.alphaBlending)
  i736.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[11], i736.colorWriteMask)
  i736.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[12], i736.offsetUnits)
  i736.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[13], i736.offsetFactor)
  i736.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[14], i736.stencilRef)
  i736.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[15], i736.stencilReadMask)
  i736.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i737[16], i736.stencilWriteMask)
  i736.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i737[17], i736.stencilOp)
  i736.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i737[18], i736.stencilOpFront)
  i736.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i737[19], i736.stencilOpBack)
  var i739 = i737[20]
  var i738 = []
  for(var i = 0; i < i739.length; i += 1) {
    i738.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i739[i + 0]) );
  }
  i736.tags = i738
  var i741 = i737[21]
  var i740 = []
  for(var i = 0; i < i741.length; i += 1) {
    i740.push( i741[i + 0] );
  }
  i736.passDefinedKeywords = i740
  var i743 = i737[22]
  var i742 = []
  for(var i = 0; i < i743.length; i += 1) {
    i742.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i743[i + 0]) );
  }
  i736.passDefinedKeywordGroups = i742
  var i745 = i737[23]
  var i744 = []
  for(var i = 0; i < i745.length; i += 1) {
    i744.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i745[i + 0]) );
  }
  i736.variants = i744
  var i747 = i737[24]
  var i746 = []
  for(var i = 0; i < i747.length; i += 1) {
    i746.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i747[i + 0]) );
  }
  i736.excludedVariants = i746
  i736.hasDepthReader = !!i737[25]
  return i736
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i749 = data
  i748.val = i749[0]
  i748.name = i749[1]
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i750 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i751 = data
  i750.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[0], i750.src)
  i750.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[1], i750.dst)
  i750.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i751[2], i750.op)
  return i750
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i753 = data
  i752.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i753[0], i752.pass)
  i752.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i753[1], i752.fail)
  i752.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i753[2], i752.zFail)
  i752.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i753[3], i752.comp)
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i757 = data
  i756.name = i757[0]
  i756.value = i757[1]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i761 = data
  var i763 = i761[0]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( i763[i + 0] );
  }
  i760.keywords = i762
  i760.hasDiscard = !!i761[1]
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i767 = data
  i766.passId = i767[0]
  i766.subShaderIndex = i767[1]
  var i769 = i767[2]
  var i768 = []
  for(var i = 0; i < i769.length; i += 1) {
    i768.push( i769[i + 0] );
  }
  i766.keywords = i768
  i766.vertexProgram = i767[3]
  i766.fragmentProgram = i767[4]
  i766.exportedForWebGl2 = !!i767[5]
  i766.readDepth = !!i767[6]
  return i766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i772 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i773 = data
  request.r(i773[0], i773[1], 0, i772, 'shader')
  i772.pass = i773[2]
  return i772
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i777 = data
  i776.name = i777[0]
  i776.type = i777[1]
  i776.value = new pc.Vec4( i777[2], i777[3], i777[4], i777[5] )
  i776.textureValue = i777[6]
  i776.shaderPropertyFlag = i777[7]
  return i776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i778 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i779 = data
  i778.name = i779[0]
  request.r(i779[1], i779[2], 0, i778, 'texture')
  i778.aabb = i779[3]
  i778.vertices = i779[4]
  i778.triangles = i779[5]
  i778.textureRect = UnityEngine.Rect.MinMaxRect(i779[6], i779[7], i779[8], i779[9])
  i778.packedRect = UnityEngine.Rect.MinMaxRect(i779[10], i779[11], i779[12], i779[13])
  i778.border = new pc.Vec4( i779[14], i779[15], i779[16], i779[17] )
  i778.transparency = i779[18]
  i778.bounds = i779[19]
  i778.pixelsPerUnit = i779[20]
  i778.textureWidth = i779[21]
  i778.textureHeight = i779[22]
  i778.nativeSize = new pc.Vec2( i779[23], i779[24] )
  i778.pivot = new pc.Vec2( i779[25], i779[26] )
  i778.textureRectOffset = new pc.Vec2( i779[27], i779[28] )
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i781 = data
  i780.name = i781[0]
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i782 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i783 = data
  i782.name = i783[0]
  i782.wrapMode = i783[1]
  i782.isLooping = !!i783[2]
  i782.length = i783[3]
  var i785 = i783[4]
  var i784 = []
  for(var i = 0; i < i785.length; i += 1) {
    i784.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i785[i + 0]) );
  }
  i782.curves = i784
  var i787 = i783[5]
  var i786 = []
  for(var i = 0; i < i787.length; i += 1) {
    i786.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i787[i + 0]) );
  }
  i782.events = i786
  i782.halfPrecision = !!i783[6]
  i782._frameRate = i783[7]
  i782.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i783[8], i782.localBounds)
  i782.hasMuscleCurves = !!i783[9]
  var i789 = i783[10]
  var i788 = []
  for(var i = 0; i < i789.length; i += 1) {
    i788.push( i789[i + 0] );
  }
  i782.clipMuscleConstant = i788
  i782.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i783[11], i782.clipBindingConstant)
  return i782
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i793 = data
  i792.path = i793[0]
  i792.hash = i793[1]
  i792.componentType = i793[2]
  i792.property = i793[3]
  i792.keys = i793[4]
  var i795 = i793[5]
  var i794 = []
  for(var i = 0; i < i795.length; i += 1) {
    i794.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i795[i + 0]) );
  }
  i792.objectReferenceKeys = i794
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i799 = data
  i798.time = i799[0]
  request.r(i799[1], i799[2], 0, i798, 'value')
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i803 = data
  i802.functionName = i803[0]
  i802.floatParameter = i803[1]
  i802.intParameter = i803[2]
  i802.stringParameter = i803[3]
  request.r(i803[4], i803[5], 0, i802, 'objectReferenceParameter')
  i802.time = i803[6]
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i804 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i805 = data
  i804.center = new pc.Vec3( i805[0], i805[1], i805[2] )
  i804.extends = new pc.Vec3( i805[3], i805[4], i805[5] )
  return i804
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i809 = data
  var i811 = i809[0]
  var i810 = []
  for(var i = 0; i < i811.length; i += 1) {
    i810.push( i811[i + 0] );
  }
  i808.genericBindings = i810
  var i813 = i809[1]
  var i812 = []
  for(var i = 0; i < i813.length; i += 1) {
    i812.push( i813[i + 0] );
  }
  i808.pptrCurveMapping = i812
  return i808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i815 = data
  i814.name = i815[0]
  i814.ascent = i815[1]
  i814.originalLineHeight = i815[2]
  i814.fontSize = i815[3]
  var i817 = i815[4]
  var i816 = []
  for(var i = 0; i < i817.length; i += 1) {
    i816.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i817[i + 0]) );
  }
  i814.characterInfo = i816
  request.r(i815[5], i815[6], 0, i814, 'texture')
  i814.originalFontSize = i815[7]
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i821 = data
  i820.index = i821[0]
  i820.advance = i821[1]
  i820.bearing = i821[2]
  i820.glyphWidth = i821[3]
  i820.glyphHeight = i821[4]
  i820.minX = i821[5]
  i820.maxX = i821[6]
  i820.minY = i821[7]
  i820.maxY = i821[8]
  i820.uvBottomLeftX = i821[9]
  i820.uvBottomLeftY = i821[10]
  i820.uvBottomRightX = i821[11]
  i820.uvBottomRightY = i821[12]
  i820.uvTopLeftX = i821[13]
  i820.uvTopLeftY = i821[14]
  i820.uvTopRightX = i821[15]
  i820.uvTopRightY = i821[16]
  return i820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i822 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i823 = data
  i822.name = i823[0]
  var i825 = i823[1]
  var i824 = []
  for(var i = 0; i < i825.length; i += 1) {
    i824.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i825[i + 0]) );
  }
  i822.layers = i824
  var i827 = i823[2]
  var i826 = []
  for(var i = 0; i < i827.length; i += 1) {
    i826.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i827[i + 0]) );
  }
  i822.parameters = i826
  i822.animationClips = i823[3]
  i822.avatarUnsupported = i823[4]
  return i822
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i830 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i831 = data
  i830.name = i831[0]
  i830.defaultWeight = i831[1]
  i830.blendingMode = i831[2]
  i830.avatarMask = i831[3]
  i830.syncedLayerIndex = i831[4]
  i830.syncedLayerAffectsTiming = !!i831[5]
  i830.syncedLayers = i831[6]
  i830.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i831[7], i830.stateMachine)
  return i830
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i833 = data
  i832.id = i833[0]
  i832.name = i833[1]
  i832.path = i833[2]
  var i835 = i833[3]
  var i834 = []
  for(var i = 0; i < i835.length; i += 1) {
    i834.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i835[i + 0]) );
  }
  i832.states = i834
  var i837 = i833[4]
  var i836 = []
  for(var i = 0; i < i837.length; i += 1) {
    i836.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i837[i + 0]) );
  }
  i832.machines = i836
  var i839 = i833[5]
  var i838 = []
  for(var i = 0; i < i839.length; i += 1) {
    i838.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i839[i + 0]) );
  }
  i832.entryStateTransitions = i838
  var i841 = i833[6]
  var i840 = []
  for(var i = 0; i < i841.length; i += 1) {
    i840.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i841[i + 0]) );
  }
  i832.exitStateTransitions = i840
  var i843 = i833[7]
  var i842 = []
  for(var i = 0; i < i843.length; i += 1) {
    i842.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i843[i + 0]) );
  }
  i832.anyStateTransitions = i842
  i832.defaultStateId = i833[8]
  return i832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i846 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i847 = data
  i846.id = i847[0]
  i846.name = i847[1]
  i846.cycleOffset = i847[2]
  i846.cycleOffsetParameter = i847[3]
  i846.cycleOffsetParameterActive = !!i847[4]
  i846.mirror = !!i847[5]
  i846.mirrorParameter = i847[6]
  i846.mirrorParameterActive = !!i847[7]
  i846.motionId = i847[8]
  i846.nameHash = i847[9]
  i846.fullPathHash = i847[10]
  i846.speed = i847[11]
  i846.speedParameter = i847[12]
  i846.speedParameterActive = !!i847[13]
  i846.tag = i847[14]
  i846.tagHash = i847[15]
  i846.writeDefaultValues = !!i847[16]
  var i849 = i847[17]
  var i848 = []
  for(var i = 0; i < i849.length; i += 2) {
  request.r(i849[i + 0], i849[i + 1], 2, i848, '')
  }
  i846.behaviours = i848
  var i851 = i847[18]
  var i850 = []
  for(var i = 0; i < i851.length; i += 1) {
    i850.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i851[i + 0]) );
  }
  i846.transitions = i850
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i856 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i857 = data
  i856.fullPath = i857[0]
  i856.canTransitionToSelf = !!i857[1]
  i856.duration = i857[2]
  i856.exitTime = i857[3]
  i856.hasExitTime = !!i857[4]
  i856.hasFixedDuration = !!i857[5]
  i856.interruptionSource = i857[6]
  i856.offset = i857[7]
  i856.orderedInterruption = !!i857[8]
  i856.destinationStateId = i857[9]
  i856.isExit = !!i857[10]
  i856.mute = !!i857[11]
  i856.solo = !!i857[12]
  var i859 = i857[13]
  var i858 = []
  for(var i = 0; i < i859.length; i += 1) {
    i858.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i859[i + 0]) );
  }
  i856.conditions = i858
  return i856
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i865 = data
  i864.destinationStateId = i865[0]
  i864.isExit = !!i865[1]
  i864.mute = !!i865[2]
  i864.solo = !!i865[3]
  var i867 = i865[4]
  var i866 = []
  for(var i = 0; i < i867.length; i += 1) {
    i866.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i867[i + 0]) );
  }
  i864.conditions = i866
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i871 = data
  i870.defaultBool = !!i871[0]
  i870.defaultFloat = i871[1]
  i870.defaultInt = i871[2]
  i870.name = i871[3]
  i870.nameHash = i871[4]
  i870.type = i871[5]
  return i870
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i872 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i873 = data
  i872.name = i873[0]
  i872.bytes64 = i873[1]
  i872.data = i873[2]
  return i872
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i874 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i875 = data
  i874.hashCode = i875[0]
  request.r(i875[1], i875[2], 0, i874, 'material')
  i874.materialHashCode = i875[3]
  request.r(i875[4], i875[5], 0, i874, 'atlas')
  i874.normalStyle = i875[6]
  i874.normalSpacingOffset = i875[7]
  i874.boldStyle = i875[8]
  i874.boldSpacing = i875[9]
  i874.italicStyle = i875[10]
  i874.tabSize = i875[11]
  i874.m_Version = i875[12]
  i874.m_SourceFontFileGUID = i875[13]
  request.r(i875[14], i875[15], 0, i874, 'm_SourceFontFile_EditorRef')
  request.r(i875[16], i875[17], 0, i874, 'm_SourceFontFile')
  i874.m_AtlasPopulationMode = i875[18]
  i874.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i875[19], i874.m_FaceInfo)
  var i877 = i875[20]
  var i876 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i877.length; i += 1) {
    i876.add(request.d('UnityEngine.TextCore.Glyph', i877[i + 0]));
  }
  i874.m_GlyphTable = i876
  var i879 = i875[21]
  var i878 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i879.length; i += 1) {
    i878.add(request.d('TMPro.TMP_Character', i879[i + 0]));
  }
  i874.m_CharacterTable = i878
  var i881 = i875[22]
  var i880 = []
  for(var i = 0; i < i881.length; i += 2) {
  request.r(i881[i + 0], i881[i + 1], 2, i880, '')
  }
  i874.m_AtlasTextures = i880
  i874.m_AtlasTextureIndex = i875[23]
  i874.m_IsMultiAtlasTexturesEnabled = !!i875[24]
  i874.m_ClearDynamicDataOnBuild = !!i875[25]
  var i883 = i875[26]
  var i882 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i883.length; i += 1) {
    i882.add(request.d('UnityEngine.TextCore.GlyphRect', i883[i + 0]));
  }
  i874.m_UsedGlyphRects = i882
  var i885 = i875[27]
  var i884 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i885.length; i += 1) {
    i884.add(request.d('UnityEngine.TextCore.GlyphRect', i885[i + 0]));
  }
  i874.m_FreeGlyphRects = i884
  i874.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i875[28], i874.m_fontInfo)
  i874.m_AtlasWidth = i875[29]
  i874.m_AtlasHeight = i875[30]
  i874.m_AtlasPadding = i875[31]
  i874.m_AtlasRenderMode = i875[32]
  var i887 = i875[33]
  var i886 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i887.length; i += 1) {
    i886.add(request.d('TMPro.TMP_Glyph', i887[i + 0]));
  }
  i874.m_glyphInfoList = i886
  i874.m_KerningTable = request.d('TMPro.KerningTable', i875[34], i874.m_KerningTable)
  i874.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i875[35], i874.m_FontFeatureTable)
  var i889 = i875[36]
  var i888 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i889.length; i += 2) {
  request.r(i889[i + 0], i889[i + 1], 1, i888, '')
  }
  i874.fallbackFontAssets = i888
  var i891 = i875[37]
  var i890 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i891.length; i += 2) {
  request.r(i891[i + 0], i891[i + 1], 1, i890, '')
  }
  i874.m_FallbackFontAssetTable = i890
  i874.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i875[38], i874.m_CreationSettings)
  var i893 = i875[39]
  var i892 = []
  for(var i = 0; i < i893.length; i += 1) {
    i892.push( request.d('TMPro.TMP_FontWeightPair', i893[i + 0]) );
  }
  i874.m_FontWeightTable = i892
  var i895 = i875[40]
  var i894 = []
  for(var i = 0; i < i895.length; i += 1) {
    i894.push( request.d('TMPro.TMP_FontWeightPair', i895[i + 0]) );
  }
  i874.fontWeights = i894
  return i874
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i896 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i897 = data
  i896.m_FaceIndex = i897[0]
  i896.m_FamilyName = i897[1]
  i896.m_StyleName = i897[2]
  i896.m_PointSize = i897[3]
  i896.m_Scale = i897[4]
  i896.m_UnitsPerEM = i897[5]
  i896.m_LineHeight = i897[6]
  i896.m_AscentLine = i897[7]
  i896.m_CapLine = i897[8]
  i896.m_MeanLine = i897[9]
  i896.m_Baseline = i897[10]
  i896.m_DescentLine = i897[11]
  i896.m_SuperscriptOffset = i897[12]
  i896.m_SuperscriptSize = i897[13]
  i896.m_SubscriptOffset = i897[14]
  i896.m_SubscriptSize = i897[15]
  i896.m_UnderlineOffset = i897[16]
  i896.m_UnderlineThickness = i897[17]
  i896.m_StrikethroughOffset = i897[18]
  i896.m_StrikethroughThickness = i897[19]
  i896.m_TabWidth = i897[20]
  return i896
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i900 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i901 = data
  i900.m_Index = i901[0]
  i900.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i901[1], i900.m_Metrics)
  i900.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i901[2], i900.m_GlyphRect)
  i900.m_Scale = i901[3]
  i900.m_AtlasIndex = i901[4]
  i900.m_ClassDefinitionType = i901[5]
  return i900
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i902 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i903 = data
  i902.m_Width = i903[0]
  i902.m_Height = i903[1]
  i902.m_HorizontalBearingX = i903[2]
  i902.m_HorizontalBearingY = i903[3]
  i902.m_HorizontalAdvance = i903[4]
  return i902
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i904 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i905 = data
  i904.m_X = i905[0]
  i904.m_Y = i905[1]
  i904.m_Width = i905[2]
  i904.m_Height = i905[3]
  return i904
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i908 = root || request.c( 'TMPro.TMP_Character' )
  var i909 = data
  i908.m_ElementType = i909[0]
  i908.m_Unicode = i909[1]
  i908.m_GlyphIndex = i909[2]
  i908.m_Scale = i909[3]
  return i908
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i914 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i915 = data
  i914.Name = i915[0]
  i914.PointSize = i915[1]
  i914.Scale = i915[2]
  i914.CharacterCount = i915[3]
  i914.LineHeight = i915[4]
  i914.Baseline = i915[5]
  i914.Ascender = i915[6]
  i914.CapHeight = i915[7]
  i914.Descender = i915[8]
  i914.CenterLine = i915[9]
  i914.SuperscriptOffset = i915[10]
  i914.SubscriptOffset = i915[11]
  i914.SubSize = i915[12]
  i914.Underline = i915[13]
  i914.UnderlineThickness = i915[14]
  i914.strikethrough = i915[15]
  i914.strikethroughThickness = i915[16]
  i914.TabWidth = i915[17]
  i914.Padding = i915[18]
  i914.AtlasWidth = i915[19]
  i914.AtlasHeight = i915[20]
  return i914
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i918 = root || request.c( 'TMPro.TMP_Glyph' )
  var i919 = data
  i918.id = i919[0]
  i918.x = i919[1]
  i918.y = i919[2]
  i918.width = i919[3]
  i918.height = i919[4]
  i918.xOffset = i919[5]
  i918.yOffset = i919[6]
  i918.xAdvance = i919[7]
  i918.scale = i919[8]
  return i918
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i920 = root || request.c( 'TMPro.KerningTable' )
  var i921 = data
  var i923 = i921[0]
  var i922 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i923.length; i += 1) {
    i922.add(request.d('TMPro.KerningPair', i923[i + 0]));
  }
  i920.kerningPairs = i922
  return i920
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i926 = root || request.c( 'TMPro.KerningPair' )
  var i927 = data
  i926.xOffset = i927[0]
  i926.m_FirstGlyph = i927[1]
  i926.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i927[2], i926.m_FirstGlyphAdjustments)
  i926.m_SecondGlyph = i927[3]
  i926.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i927[4], i926.m_SecondGlyphAdjustments)
  i926.m_IgnoreSpacingAdjustments = !!i927[5]
  return i926
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i928 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i929 = data
  var i931 = i929[0]
  var i930 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i931.length; i += 1) {
    i930.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i931[i + 0]));
  }
  i928.m_GlyphPairAdjustmentRecords = i930
  return i928
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i934 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i935 = data
  i934.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i935[0], i934.m_FirstAdjustmentRecord)
  i934.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i935[1], i934.m_SecondAdjustmentRecord)
  i934.m_FeatureLookupFlags = i935[2]
  return i934
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i938 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i939 = data
  i938.sourceFontFileName = i939[0]
  i938.sourceFontFileGUID = i939[1]
  i938.pointSizeSamplingMode = i939[2]
  i938.pointSize = i939[3]
  i938.padding = i939[4]
  i938.packingMode = i939[5]
  i938.atlasWidth = i939[6]
  i938.atlasHeight = i939[7]
  i938.characterSetSelectionMode = i939[8]
  i938.characterSequence = i939[9]
  i938.referencedFontAssetGUID = i939[10]
  i938.referencedTextAssetGUID = i939[11]
  i938.fontStyle = i939[12]
  i938.fontStyleModifier = i939[13]
  i938.renderMode = i939[14]
  i938.includeFontFeatures = !!i939[15]
  return i938
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i942 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i943 = data
  request.r(i943[0], i943[1], 0, i942, 'regularTypeface')
  request.r(i943[2], i943[3], 0, i942, 'italicTypeface')
  return i942
}

Deserializers["AudioLibrary"] = function (request, data, root) {
  var i944 = root || request.c( 'AudioLibrary' )
  var i945 = data
  var i947 = i945[0]
  var i946 = new (System.Collections.Generic.List$1(Bridge.ns('AudioLibrary+ClipEntry')))
  for(var i = 0; i < i947.length; i += 1) {
    i946.add(request.d('AudioLibrary+ClipEntry', i947[i + 0]));
  }
  i944.clips = i946
  return i944
}

Deserializers["AudioLibrary+ClipEntry"] = function (request, data, root) {
  var i950 = root || request.c( 'AudioLibrary+ClipEntry' )
  var i951 = data
  i950.key = i951[0]
  i950.channel = i951[1]
  request.r(i951[2], i951[3], 0, i950, 'clip')
  i950.volume = i951[4]
  i950.loop = !!i951[5]
  return i950
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i952 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i953 = data
  i952.useSafeMode = !!i953[0]
  i952.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i953[1], i952.safeModeOptions)
  i952.timeScale = i953[2]
  i952.unscaledTimeScale = i953[3]
  i952.useSmoothDeltaTime = !!i953[4]
  i952.maxSmoothUnscaledTime = i953[5]
  i952.rewindCallbackMode = i953[6]
  i952.showUnityEditorReport = !!i953[7]
  i952.logBehaviour = i953[8]
  i952.drawGizmos = !!i953[9]
  i952.defaultRecyclable = !!i953[10]
  i952.defaultAutoPlay = i953[11]
  i952.defaultUpdateType = i953[12]
  i952.defaultTimeScaleIndependent = !!i953[13]
  i952.defaultEaseType = i953[14]
  i952.defaultEaseOvershootOrAmplitude = i953[15]
  i952.defaultEasePeriod = i953[16]
  i952.defaultAutoKill = !!i953[17]
  i952.defaultLoopType = i953[18]
  i952.debugMode = !!i953[19]
  i952.debugStoreTargetId = !!i953[20]
  i952.showPreviewPanel = !!i953[21]
  i952.storeSettingsLocation = i953[22]
  i952.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i953[23], i952.modules)
  i952.createASMDEF = !!i953[24]
  i952.showPlayingTweens = !!i953[25]
  i952.showPausedTweens = !!i953[26]
  return i952
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i954 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i955 = data
  i954.logBehaviour = i955[0]
  i954.nestedTweenFailureBehaviour = i955[1]
  return i954
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i956 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i957 = data
  i956.showPanel = !!i957[0]
  i956.audioEnabled = !!i957[1]
  i956.physicsEnabled = !!i957[2]
  i956.physics2DEnabled = !!i957[3]
  i956.spriteEnabled = !!i957[4]
  i956.uiEnabled = !!i957[5]
  i956.textMeshProEnabled = !!i957[6]
  i956.tk2DEnabled = !!i957[7]
  i956.deAudioEnabled = !!i957[8]
  i956.deUnityExtendedEnabled = !!i957[9]
  i956.epoOutlineEnabled = !!i957[10]
  return i956
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i958 = root || request.c( 'TMPro.TMP_Settings' )
  var i959 = data
  i958.m_enableWordWrapping = !!i959[0]
  i958.m_enableKerning = !!i959[1]
  i958.m_enableExtraPadding = !!i959[2]
  i958.m_enableTintAllSprites = !!i959[3]
  i958.m_enableParseEscapeCharacters = !!i959[4]
  i958.m_EnableRaycastTarget = !!i959[5]
  i958.m_GetFontFeaturesAtRuntime = !!i959[6]
  i958.m_missingGlyphCharacter = i959[7]
  i958.m_warningsDisabled = !!i959[8]
  request.r(i959[9], i959[10], 0, i958, 'm_defaultFontAsset')
  i958.m_defaultFontAssetPath = i959[11]
  i958.m_defaultFontSize = i959[12]
  i958.m_defaultAutoSizeMinRatio = i959[13]
  i958.m_defaultAutoSizeMaxRatio = i959[14]
  i958.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i959[15], i959[16] )
  i958.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i959[17], i959[18] )
  i958.m_autoSizeTextContainer = !!i959[19]
  i958.m_IsTextObjectScaleStatic = !!i959[20]
  var i961 = i959[21]
  var i960 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i961.length; i += 2) {
  request.r(i961[i + 0], i961[i + 1], 1, i960, '')
  }
  i958.m_fallbackFontAssets = i960
  i958.m_matchMaterialPreset = !!i959[22]
  request.r(i959[23], i959[24], 0, i958, 'm_defaultSpriteAsset')
  i958.m_defaultSpriteAssetPath = i959[25]
  i958.m_enableEmojiSupport = !!i959[26]
  i958.m_MissingCharacterSpriteUnicode = i959[27]
  i958.m_defaultColorGradientPresetsPath = i959[28]
  request.r(i959[29], i959[30], 0, i958, 'm_defaultStyleSheet')
  i958.m_StyleSheetsResourcePath = i959[31]
  request.r(i959[32], i959[33], 0, i958, 'm_leadingCharacters')
  request.r(i959[34], i959[35], 0, i958, 'm_followingCharacters')
  i958.m_UseModernHangulLineBreakingRules = !!i959[36]
  return i958
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i962 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i963 = data
  i962.hashCode = i963[0]
  request.r(i963[1], i963[2], 0, i962, 'material')
  i962.materialHashCode = i963[3]
  request.r(i963[4], i963[5], 0, i962, 'spriteSheet')
  var i965 = i963[6]
  var i964 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i965.length; i += 1) {
    i964.add(request.d('TMPro.TMP_Sprite', i965[i + 0]));
  }
  i962.spriteInfoList = i964
  var i967 = i963[7]
  var i966 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i967.length; i += 2) {
  request.r(i967[i + 0], i967[i + 1], 1, i966, '')
  }
  i962.fallbackSpriteAssets = i966
  i962.m_Version = i963[8]
  i962.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i963[9], i962.m_FaceInfo)
  var i969 = i963[10]
  var i968 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i969.length; i += 1) {
    i968.add(request.d('TMPro.TMP_SpriteCharacter', i969[i + 0]));
  }
  i962.m_SpriteCharacterTable = i968
  var i971 = i963[11]
  var i970 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i971.length; i += 1) {
    i970.add(request.d('TMPro.TMP_SpriteGlyph', i971[i + 0]));
  }
  i962.m_SpriteGlyphTable = i970
  return i962
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i974 = root || request.c( 'TMPro.TMP_Sprite' )
  var i975 = data
  i974.name = i975[0]
  i974.hashCode = i975[1]
  i974.unicode = i975[2]
  i974.pivot = new pc.Vec2( i975[3], i975[4] )
  request.r(i975[5], i975[6], 0, i974, 'sprite')
  i974.id = i975[7]
  i974.x = i975[8]
  i974.y = i975[9]
  i974.width = i975[10]
  i974.height = i975[11]
  i974.xOffset = i975[12]
  i974.yOffset = i975[13]
  i974.xAdvance = i975[14]
  i974.scale = i975[15]
  return i974
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i980 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i981 = data
  i980.m_Name = i981[0]
  i980.m_HashCode = i981[1]
  i980.m_ElementType = i981[2]
  i980.m_Unicode = i981[3]
  i980.m_GlyphIndex = i981[4]
  i980.m_Scale = i981[5]
  return i980
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i984 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i985 = data
  request.r(i985[0], i985[1], 0, i984, 'sprite')
  i984.m_Index = i985[2]
  i984.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i985[3], i984.m_Metrics)
  i984.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i985[4], i984.m_GlyphRect)
  i984.m_Scale = i985[5]
  i984.m_AtlasIndex = i985[6]
  i984.m_ClassDefinitionType = i985[7]
  return i984
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i986 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i987 = data
  var i989 = i987[0]
  var i988 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i989.length; i += 1) {
    i988.add(request.d('TMPro.TMP_Style', i989[i + 0]));
  }
  i986.m_StyleList = i988
  return i986
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i992 = root || request.c( 'TMPro.TMP_Style' )
  var i993 = data
  i992.m_Name = i993[0]
  i992.m_HashCode = i993[1]
  i992.m_OpeningDefinition = i993[2]
  i992.m_ClosingDefinition = i993[3]
  i992.m_OpeningTagArray = i993[4]
  i992.m_ClosingTagArray = i993[5]
  i992.m_OpeningTagUnicodeArray = i993[6]
  i992.m_ClosingTagUnicodeArray = i993[7]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i995 = data
  var i997 = i995[0]
  var i996 = []
  for(var i = 0; i < i997.length; i += 1) {
    i996.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i997[i + 0]) );
  }
  i994.files = i996
  i994.componentToPrefabIds = i995[1]
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1001 = data
  i1000.path = i1001[0]
  request.r(i1001[1], i1001[2], 0, i1000, 'unityObject')
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1003 = data
  var i1005 = i1003[0]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1005[i + 0]) );
  }
  i1002.scriptsExecutionOrder = i1004
  var i1007 = i1003[1]
  var i1006 = []
  for(var i = 0; i < i1007.length; i += 1) {
    i1006.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1007[i + 0]) );
  }
  i1002.sortingLayers = i1006
  var i1009 = i1003[2]
  var i1008 = []
  for(var i = 0; i < i1009.length; i += 1) {
    i1008.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1009[i + 0]) );
  }
  i1002.cullingLayers = i1008
  i1002.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1003[3], i1002.timeSettings)
  i1002.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1003[4], i1002.physicsSettings)
  i1002.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1003[5], i1002.physics2DSettings)
  i1002.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1003[6], i1002.qualitySettings)
  i1002.enableRealtimeShadows = !!i1003[7]
  i1002.enableAutoInstancing = !!i1003[8]
  i1002.enableDynamicBatching = !!i1003[9]
  i1002.lightmapEncodingQuality = i1003[10]
  i1002.desiredColorSpace = i1003[11]
  var i1011 = i1003[12]
  var i1010 = []
  for(var i = 0; i < i1011.length; i += 1) {
    i1010.push( i1011[i + 0] );
  }
  i1002.allTags = i1010
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1015 = data
  i1014.name = i1015[0]
  i1014.value = i1015[1]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1019 = data
  i1018.id = i1019[0]
  i1018.name = i1019[1]
  i1018.value = i1019[2]
  return i1018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1022 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1023 = data
  i1022.id = i1023[0]
  i1022.name = i1023[1]
  return i1022
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1025 = data
  i1024.fixedDeltaTime = i1025[0]
  i1024.maximumDeltaTime = i1025[1]
  i1024.timeScale = i1025[2]
  i1024.maximumParticleTimestep = i1025[3]
  return i1024
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1026 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1027 = data
  i1026.gravity = new pc.Vec3( i1027[0], i1027[1], i1027[2] )
  i1026.defaultSolverIterations = i1027[3]
  i1026.bounceThreshold = i1027[4]
  i1026.autoSyncTransforms = !!i1027[5]
  i1026.autoSimulation = !!i1027[6]
  var i1029 = i1027[7]
  var i1028 = []
  for(var i = 0; i < i1029.length; i += 1) {
    i1028.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1029[i + 0]) );
  }
  i1026.collisionMatrix = i1028
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1033 = data
  i1032.enabled = !!i1033[0]
  i1032.layerId = i1033[1]
  i1032.otherLayerId = i1033[2]
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1035 = data
  request.r(i1035[0], i1035[1], 0, i1034, 'material')
  i1034.gravity = new pc.Vec2( i1035[2], i1035[3] )
  i1034.positionIterations = i1035[4]
  i1034.velocityIterations = i1035[5]
  i1034.velocityThreshold = i1035[6]
  i1034.maxLinearCorrection = i1035[7]
  i1034.maxAngularCorrection = i1035[8]
  i1034.maxTranslationSpeed = i1035[9]
  i1034.maxRotationSpeed = i1035[10]
  i1034.baumgarteScale = i1035[11]
  i1034.baumgarteTOIScale = i1035[12]
  i1034.timeToSleep = i1035[13]
  i1034.linearSleepTolerance = i1035[14]
  i1034.angularSleepTolerance = i1035[15]
  i1034.defaultContactOffset = i1035[16]
  i1034.autoSimulation = !!i1035[17]
  i1034.queriesHitTriggers = !!i1035[18]
  i1034.queriesStartInColliders = !!i1035[19]
  i1034.callbacksOnDisable = !!i1035[20]
  i1034.reuseCollisionCallbacks = !!i1035[21]
  i1034.autoSyncTransforms = !!i1035[22]
  var i1037 = i1035[23]
  var i1036 = []
  for(var i = 0; i < i1037.length; i += 1) {
    i1036.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1037[i + 0]) );
  }
  i1034.collisionMatrix = i1036
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1041 = data
  i1040.enabled = !!i1041[0]
  i1040.layerId = i1041[1]
  i1040.otherLayerId = i1041[2]
  return i1040
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1042 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1043 = data
  var i1045 = i1043[0]
  var i1044 = []
  for(var i = 0; i < i1045.length; i += 1) {
    i1044.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1045[i + 0]) );
  }
  i1042.qualityLevels = i1044
  var i1047 = i1043[1]
  var i1046 = []
  for(var i = 0; i < i1047.length; i += 1) {
    i1046.push( i1047[i + 0] );
  }
  i1042.names = i1046
  i1042.shadows = i1043[2]
  i1042.anisotropicFiltering = i1043[3]
  i1042.antiAliasing = i1043[4]
  i1042.lodBias = i1043[5]
  i1042.shadowCascades = i1043[6]
  i1042.shadowDistance = i1043[7]
  i1042.shadowmaskMode = i1043[8]
  i1042.shadowProjection = i1043[9]
  i1042.shadowResolution = i1043[10]
  i1042.softParticles = !!i1043[11]
  i1042.softVegetation = !!i1043[12]
  i1042.activeColorSpace = i1043[13]
  i1042.desiredColorSpace = i1043[14]
  i1042.masterTextureLimit = i1043[15]
  i1042.maxQueuedFrames = i1043[16]
  i1042.particleRaycastBudget = i1043[17]
  i1042.pixelLightCount = i1043[18]
  i1042.realtimeReflectionProbes = !!i1043[19]
  i1042.shadowCascade2Split = i1043[20]
  i1042.shadowCascade4Split = new pc.Vec3( i1043[21], i1043[22], i1043[23] )
  i1042.streamingMipmapsActive = !!i1043[24]
  i1042.vSyncCount = i1043[25]
  i1042.asyncUploadBufferSize = i1043[26]
  i1042.asyncUploadTimeSlice = i1043[27]
  i1042.billboardsFaceCameraPosition = !!i1043[28]
  i1042.shadowNearPlaneOffset = i1043[29]
  i1042.streamingMipmapsMemoryBudget = i1043[30]
  i1042.maximumLODLevel = i1043[31]
  i1042.streamingMipmapsAddAllCameras = !!i1043[32]
  i1042.streamingMipmapsMaxLevelReduction = i1043[33]
  i1042.streamingMipmapsRenderersPerFrame = i1043[34]
  i1042.resolutionScalingFixedDPIFactor = i1043[35]
  i1042.streamingMipmapsMaxFileIORequests = i1043[36]
  i1042.currentQualityLevel = i1043[37]
  return i1042
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1053 = data
  i1052.mode = i1053[0]
  i1052.parameter = i1053[1]
  i1052.threshold = i1053[2]
  return i1052
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1054 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1055 = data
  i1054.xPlacement = i1055[0]
  i1054.yPlacement = i1055[1]
  i1054.xAdvance = i1055[2]
  i1054.yAdvance = i1055[3]
  return i1054
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1056 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i1057 = data
  i1056.m_GlyphIndex = i1057[0]
  i1056.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i1057[1], i1056.m_GlyphValueRecord)
  return i1056
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i1058 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i1059 = data
  i1058.m_XPlacement = i1059[0]
  i1058.m_YPlacement = i1059[1]
  i1058.m_XAdvance = i1059[2]
  i1058.m_YAdvance = i1059[3]
  return i1058
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23,"commandBufferCount":24,"cameraType":25},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"color":16,"sprite":20,"flipX":22,"flipY":23,"drawMode":24,"size":25,"tileMode":27,"adaptiveModeThreshold":28,"maskInteraction":29,"spriteSortPoint":30},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"enabled":0,"planeDistance":1,"referencePixelsPerUnit":2,"isFallbackOverlay":3,"renderMode":4,"renderOrder":5,"sortingLayerName":6,"sortingOrder":7,"scaleFactor":8,"worldCamera":9,"overrideSorting":11,"pixelPerfect":12,"targetDisplay":13,"overridePixelPerfect":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"compiled":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[8],"59":[60],"61":[60],"62":[60],"63":[60],"64":[60],"65":[60],"66":[60],"67":[68],"69":[68],"70":[68],"71":[68],"72":[68],"73":[68],"74":[68],"75":[68],"76":[68],"77":[68],"78":[68],"79":[68],"80":[68],"81":[8],"82":[83],"84":[85],"86":[85],"17":[1],"11":[8],"87":[60],"88":[12],"89":[1],"90":[1],"19":[17],"4":[2,1],"91":[1],"18":[17],"92":[1],"93":[1],"94":[1],"95":[1],"96":[1],"97":[1],"98":[1],"99":[1],"100":[1],"101":[2,1],"102":[1],"103":[1],"104":[1],"31":[1],"105":[2,1],"106":[1],"107":[28],"108":[28],"29":[28],"109":[28],"110":[8],"111":[8],"112":[113],"114":[8],"115":[1],"116":[83,1],"16":[1,2],"117":[1],"118":[2,1],"119":[83],"120":[2,1],"121":[1]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.RectTransform","UnityEngine.CanvasRenderer","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","CameraAspectFitter","UnityEngine.SpriteRenderer","UnityEngine.Material","GameManager","UnityEngine.GameObject","TMPro.TextMeshProUGUI","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","CanvasGroupAnimator","UnityEngine.CanvasGroup","PromtPopUp","TMPro.TMP_FontAsset","PNGSequenceUIAnimator","UnityEngine.UI.Button","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PNGSequenceUIAnimatorGO","UnityEngine.UI.Slider","SliderGrower","EnableClick","DraggableImage","PromtPopUp1","GridManager","TaskManager","AudioManager","AudioLibrary","StartClickHandler","ButtonPulse","UnityEngine.Font","UnityEngine.AudioClip","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Bullet","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text"]

Deserializers.unityVersion = "2022.3.61f1";

Deserializers.productName = "core2d";

Deserializers.lunaInitializationTime = "08/01/2025 10:01:24";

Deserializers.lunaDaysRunning = "3.0";

Deserializers.lunaVersion = "6.3.0";

Deserializers.lunaSHA = "7c1090235e749b60367a931fd9d8e53ca14842b9";

Deserializers.creativeName = "KitchenMasters_Rocket_SIP2";

Deserializers.lunaAppID = "31917";

Deserializers.projectId = "25cf7bcc16a03234c9bd68200ba66e30";

Deserializers.packagesInfo = "com.unity.textmeshpro: 3.0.7\ncom.unity.ugui: 1.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1737";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4295";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, particle-system, prefabs";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 28;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "9a6b1581-3521-4e8a-8a0e-a9431619d713";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

