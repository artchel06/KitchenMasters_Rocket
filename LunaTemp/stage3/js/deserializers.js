var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i1590 = root || request.c( 'UnityEngine.JointSpring' )
  var i1591 = data
  i1590.spring = i1591[0]
  i1590.damper = i1591[1]
  i1590.targetPosition = i1591[2]
  return i1590
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i1592 = root || request.c( 'UnityEngine.JointMotor' )
  var i1593 = data
  i1592.m_TargetVelocity = i1593[0]
  i1592.m_Force = i1593[1]
  i1592.m_FreeSpin = i1593[2]
  return i1592
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i1594 = root || request.c( 'UnityEngine.JointLimits' )
  var i1595 = data
  i1594.m_Min = i1595[0]
  i1594.m_Max = i1595[1]
  i1594.m_Bounciness = i1595[2]
  i1594.m_BounceMinVelocity = i1595[3]
  i1594.m_ContactDistance = i1595[4]
  i1594.minBounce = i1595[5]
  i1594.maxBounce = i1595[6]
  return i1594
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i1596 = root || request.c( 'UnityEngine.JointDrive' )
  var i1597 = data
  i1596.m_PositionSpring = i1597[0]
  i1596.m_PositionDamper = i1597[1]
  i1596.m_MaximumForce = i1597[2]
  i1596.m_UseAcceleration = i1597[3]
  return i1596
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i1598 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i1599 = data
  i1598.m_Spring = i1599[0]
  i1598.m_Damper = i1599[1]
  return i1598
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i1600 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i1601 = data
  i1600.m_Limit = i1601[0]
  i1600.m_Bounciness = i1601[1]
  i1600.m_ContactDistance = i1601[2]
  return i1600
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i1602 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i1603 = data
  i1602.m_ExtremumSlip = i1603[0]
  i1602.m_ExtremumValue = i1603[1]
  i1602.m_AsymptoteSlip = i1603[2]
  i1602.m_AsymptoteValue = i1603[3]
  i1602.m_Stiffness = i1603[4]
  return i1602
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i1604 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i1605 = data
  i1604.m_LowerAngle = i1605[0]
  i1604.m_UpperAngle = i1605[1]
  return i1604
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i1606 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i1607 = data
  i1606.m_MotorSpeed = i1607[0]
  i1606.m_MaximumMotorTorque = i1607[1]
  return i1606
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i1608 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i1609 = data
  i1608.m_DampingRatio = i1609[0]
  i1608.m_Frequency = i1609[1]
  i1608.m_Angle = i1609[2]
  return i1608
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i1610 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i1611 = data
  i1610.m_LowerTranslation = i1611[0]
  i1610.m_UpperTranslation = i1611[1]
  return i1610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1612 = root || new pc.UnityMaterial()
  var i1613 = data
  i1612.name = i1613[0]
  request.r(i1613[1], i1613[2], 0, i1612, 'shader')
  i1612.renderQueue = i1613[3]
  i1612.enableInstancing = !!i1613[4]
  var i1615 = i1613[5]
  var i1614 = []
  for(var i = 0; i < i1615.length; i += 1) {
    i1614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1615[i + 0]) );
  }
  i1612.floatParameters = i1614
  var i1617 = i1613[6]
  var i1616 = []
  for(var i = 0; i < i1617.length; i += 1) {
    i1616.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1617[i + 0]) );
  }
  i1612.colorParameters = i1616
  var i1619 = i1613[7]
  var i1618 = []
  for(var i = 0; i < i1619.length; i += 1) {
    i1618.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1619[i + 0]) );
  }
  i1612.vectorParameters = i1618
  var i1621 = i1613[8]
  var i1620 = []
  for(var i = 0; i < i1621.length; i += 1) {
    i1620.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1621[i + 0]) );
  }
  i1612.textureParameters = i1620
  var i1623 = i1613[9]
  var i1622 = []
  for(var i = 0; i < i1623.length; i += 1) {
    i1622.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1623[i + 0]) );
  }
  i1612.materialFlags = i1622
  return i1612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1626 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1627 = data
  i1626.name = i1627[0]
  i1626.value = i1627[1]
  return i1626
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1630 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1631 = data
  i1630.name = i1631[0]
  i1630.value = new pc.Color(i1631[1], i1631[2], i1631[3], i1631[4])
  return i1630
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1635 = data
  i1634.name = i1635[0]
  i1634.value = new pc.Vec4( i1635[1], i1635[2], i1635[3], i1635[4] )
  return i1634
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1639 = data
  i1638.name = i1639[0]
  request.r(i1639[1], i1639[2], 0, i1638, 'value')
  return i1638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1642 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1643 = data
  i1642.name = i1643[0]
  i1642.enabled = !!i1643[1]
  return i1642
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i1644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i1645 = data
  i1644.name = i1645[0]
  i1644.width = i1645[1]
  i1644.height = i1645[2]
  i1644.mipmapCount = i1645[3]
  i1644.anisoLevel = i1645[4]
  i1644.filterMode = i1645[5]
  i1644.hdr = !!i1645[6]
  i1644.format = i1645[7]
  i1644.wrapMode = i1645[8]
  i1644.alphaIsTransparency = !!i1645[9]
  i1644.alphaSource = i1645[10]
  i1644.graphicsFormat = i1645[11]
  i1644.sRGBTexture = !!i1645[12]
  i1644.desiredColorSpace = i1645[13]
  i1644.wrapU = i1645[14]
  i1644.wrapV = i1645[15]
  return i1644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1647 = data
  i1646.pivot = new pc.Vec2( i1647[0], i1647[1] )
  i1646.anchorMin = new pc.Vec2( i1647[2], i1647[3] )
  i1646.anchorMax = new pc.Vec2( i1647[4], i1647[5] )
  i1646.sizeDelta = new pc.Vec2( i1647[6], i1647[7] )
  i1646.anchoredPosition3D = new pc.Vec3( i1647[8], i1647[9], i1647[10] )
  i1646.rotation = new pc.Quat(i1647[11], i1647[12], i1647[13], i1647[14])
  i1646.scale = new pc.Vec3( i1647[15], i1647[16], i1647[17] )
  return i1646
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1648 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1649 = data
  i1648.cullTransparentMesh = !!i1649[0]
  return i1648
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1650 = root || request.c( 'UnityEngine.UI.Image' )
  var i1651 = data
  request.r(i1651[0], i1651[1], 0, i1650, 'm_Sprite')
  i1650.m_Type = i1651[2]
  i1650.m_PreserveAspect = !!i1651[3]
  i1650.m_FillCenter = !!i1651[4]
  i1650.m_FillMethod = i1651[5]
  i1650.m_FillAmount = i1651[6]
  i1650.m_FillClockwise = !!i1651[7]
  i1650.m_FillOrigin = i1651[8]
  i1650.m_UseSpriteMesh = !!i1651[9]
  i1650.m_PixelsPerUnitMultiplier = i1651[10]
  request.r(i1651[11], i1651[12], 0, i1650, 'm_Material')
  i1650.m_Maskable = !!i1651[13]
  i1650.m_Color = new pc.Color(i1651[14], i1651[15], i1651[16], i1651[17])
  i1650.m_RaycastTarget = !!i1651[18]
  i1650.m_RaycastPadding = new pc.Vec4( i1651[19], i1651[20], i1651[21], i1651[22] )
  return i1650
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1652 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1653 = data
  i1652.name = i1653[0]
  i1652.tagId = i1653[1]
  i1652.enabled = !!i1653[2]
  i1652.isStatic = !!i1653[3]
  i1652.layer = i1653[4]
  return i1652
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i1654 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i1655 = data
  i1654.name = i1655[0]
  i1654.index = i1655[1]
  i1654.startup = !!i1655[2]
  return i1654
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1656 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1657 = data
  i1656.position = new pc.Vec3( i1657[0], i1657[1], i1657[2] )
  i1656.scale = new pc.Vec3( i1657[3], i1657[4], i1657[5] )
  i1656.rotation = new pc.Quat(i1657[6], i1657[7], i1657[8], i1657[9])
  return i1656
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1658 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1659 = data
  i1658.enabled = !!i1659[0]
  i1658.aspect = i1659[1]
  i1658.orthographic = !!i1659[2]
  i1658.orthographicSize = i1659[3]
  i1658.backgroundColor = new pc.Color(i1659[4], i1659[5], i1659[6], i1659[7])
  i1658.nearClipPlane = i1659[8]
  i1658.farClipPlane = i1659[9]
  i1658.fieldOfView = i1659[10]
  i1658.depth = i1659[11]
  i1658.clearFlags = i1659[12]
  i1658.cullingMask = i1659[13]
  i1658.rect = i1659[14]
  request.r(i1659[15], i1659[16], 0, i1658, 'targetTexture')
  i1658.usePhysicalProperties = !!i1659[17]
  i1658.focalLength = i1659[18]
  i1658.sensorSize = new pc.Vec2( i1659[19], i1659[20] )
  i1658.lensShift = new pc.Vec2( i1659[21], i1659[22] )
  i1658.gateFit = i1659[23]
  i1658.commandBufferCount = i1659[24]
  i1658.cameraType = i1659[25]
  return i1658
}

Deserializers["CameraAspectFitter"] = function (request, data, root) {
  var i1660 = root || request.c( 'CameraAspectFitter' )
  var i1661 = data
  request.r(i1661[0], i1661[1], 0, i1660, 'targetSprite')
  return i1660
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i1662 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i1663 = data
  i1662.enabled = !!i1663[0]
  request.r(i1663[1], i1663[2], 0, i1662, 'sharedMaterial')
  var i1665 = i1663[3]
  var i1664 = []
  for(var i = 0; i < i1665.length; i += 2) {
  request.r(i1665[i + 0], i1665[i + 1], 2, i1664, '')
  }
  i1662.sharedMaterials = i1664
  i1662.receiveShadows = !!i1663[4]
  i1662.shadowCastingMode = i1663[5]
  i1662.sortingLayerID = i1663[6]
  i1662.sortingOrder = i1663[7]
  i1662.lightmapIndex = i1663[8]
  i1662.lightmapSceneIndex = i1663[9]
  i1662.lightmapScaleOffset = new pc.Vec4( i1663[10], i1663[11], i1663[12], i1663[13] )
  i1662.lightProbeUsage = i1663[14]
  i1662.reflectionProbeUsage = i1663[15]
  i1662.color = new pc.Color(i1663[16], i1663[17], i1663[18], i1663[19])
  request.r(i1663[20], i1663[21], 0, i1662, 'sprite')
  i1662.flipX = !!i1663[22]
  i1662.flipY = !!i1663[23]
  i1662.drawMode = i1663[24]
  i1662.size = new pc.Vec2( i1663[25], i1663[26] )
  i1662.tileMode = i1663[27]
  i1662.adaptiveModeThreshold = i1663[28]
  i1662.maskInteraction = i1663[29]
  i1662.spriteSortPoint = i1663[30]
  return i1662
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1668 = root || request.c( 'GameManager' )
  var i1669 = data
  request.r(i1669[0], i1669[1], 0, i1668, 'endPanel')
  request.r(i1669[2], i1669[3], 0, i1668, 'failPanel')
  request.r(i1669[4], i1669[5], 0, i1668, 'endPanel2')
  i1668.end = !!i1669[6]
  request.r(i1669[7], i1669[8], 0, i1668, 'hand')
  i1668.enableSound = !!i1669[9]
  request.r(i1669[10], i1669[11], 0, i1668, 'startClickHandler')
  request.r(i1669[12], i1669[13], 0, i1668, 'mainCanvas')
  request.r(i1669[14], i1669[15], 0, i1668, 'gamePlayCanvas')
  request.r(i1669[16], i1669[17], 0, i1668, 'currentlyDragged')
  i1668.isAnimating = !!i1669[18]
  request.r(i1669[19], i1669[20], 0, i1668, 'niceMatch')
  request.r(i1669[21], i1669[22], 0, i1668, 'noMatch')
  request.r(i1669[23], i1669[24], 0, i1668, 'gamePlayPanel1')
  request.r(i1669[25], i1669[26], 0, i1668, 'gamePlayPanel2')
  request.r(i1669[27], i1669[28], 0, i1668, 'gamePlayPanel3')
  request.r(i1669[29], i1669[30], 0, i1668, 'gamePlayPanel4')
  request.r(i1669[31], i1669[32], 0, i1668, 'gamePlayPanel5')
  request.r(i1669[33], i1669[34], 0, i1668, 'gamePlayPanel6')
  request.r(i1669[35], i1669[36], 0, i1668, 'gamePlayPanel7')
  request.r(i1669[37], i1669[38], 0, i1668, 'gamePlayPanel8')
  request.r(i1669[39], i1669[40], 0, i1668, 'currentGamePlayPanel')
  i1668.level = i1669[41]
  i1668.score = i1669[42]
  request.r(i1669[43], i1669[44], 0, i1668, 'scoreTxt')
  request.r(i1669[45], i1669[46], 0, i1668, 'RockParticle')
  request.r(i1669[47], i1669[48], 0, i1668, 'snake')
  i1668.currentScore = i1669[49]
  return i1668
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1670 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1671 = data
  i1670.enabled = !!i1671[0]
  i1670.planeDistance = i1671[1]
  i1670.referencePixelsPerUnit = i1671[2]
  i1670.isFallbackOverlay = !!i1671[3]
  i1670.renderMode = i1671[4]
  i1670.renderOrder = i1671[5]
  i1670.sortingLayerName = i1671[6]
  i1670.sortingOrder = i1671[7]
  i1670.scaleFactor = i1671[8]
  request.r(i1671[9], i1671[10], 0, i1670, 'worldCamera')
  i1670.overrideSorting = !!i1671[11]
  i1670.pixelPerfect = !!i1671[12]
  i1670.targetDisplay = i1671[13]
  i1670.overridePixelPerfect = !!i1671[14]
  return i1670
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1672 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1673 = data
  i1672.m_UiScaleMode = i1673[0]
  i1672.m_ReferencePixelsPerUnit = i1673[1]
  i1672.m_ScaleFactor = i1673[2]
  i1672.m_ReferenceResolution = new pc.Vec2( i1673[3], i1673[4] )
  i1672.m_ScreenMatchMode = i1673[5]
  i1672.m_MatchWidthOrHeight = i1673[6]
  i1672.m_PhysicalUnit = i1673[7]
  i1672.m_FallbackScreenDPI = i1673[8]
  i1672.m_DefaultSpriteDPI = i1673[9]
  i1672.m_DynamicPixelsPerUnit = i1673[10]
  i1672.m_PresetInfoIsWorld = !!i1673[11]
  return i1672
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1674 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1675 = data
  i1674.m_IgnoreReversedGraphics = !!i1675[0]
  i1674.m_BlockingObjects = i1675[1]
  i1674.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1675[2] )
  return i1674
}

Deserializers["CanvasGroupAnimator"] = function (request, data, root) {
  var i1676 = root || request.c( 'CanvasGroupAnimator' )
  var i1677 = data
  i1676.notCloud = !!i1677[0]
  request.r(i1677[1], i1677[2], 0, i1676, 'canvasGroup')
  i1676.animateFade = !!i1677[3]
  i1676.triggerOnStart = !!i1677[4]
  i1676.isLooping = !!i1677[5]
  i1676.fadeTo = i1677[6]
  i1676.fadeDuration = i1677[7]
  i1676.fadeEaseType = i1677[8]
  return i1676
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1678 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1679 = data
  i1678.m_Alpha = i1679[0]
  i1678.m_Interactable = !!i1679[1]
  i1678.m_BlocksRaycasts = !!i1679[2]
  i1678.m_IgnoreParentGroups = !!i1679[3]
  i1678.enabled = !!i1679[4]
  return i1678
}

Deserializers["PromtPopUp"] = function (request, data, root) {
  var i1680 = root || request.c( 'PromtPopUp' )
  var i1681 = data
  i1680.DestroyGameObject = !!i1681[0]
  return i1680
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i1682 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i1683 = data
  i1682.m_hasFontAssetChanged = !!i1683[0]
  request.r(i1683[1], i1683[2], 0, i1682, 'm_baseMaterial')
  i1682.m_maskOffset = new pc.Vec4( i1683[3], i1683[4], i1683[5], i1683[6] )
  i1682.m_text = i1683[7]
  i1682.m_isRightToLeft = !!i1683[8]
  request.r(i1683[9], i1683[10], 0, i1682, 'm_fontAsset')
  request.r(i1683[11], i1683[12], 0, i1682, 'm_sharedMaterial')
  var i1685 = i1683[13]
  var i1684 = []
  for(var i = 0; i < i1685.length; i += 2) {
  request.r(i1685[i + 0], i1685[i + 1], 2, i1684, '')
  }
  i1682.m_fontSharedMaterials = i1684
  request.r(i1683[14], i1683[15], 0, i1682, 'm_fontMaterial')
  var i1687 = i1683[16]
  var i1686 = []
  for(var i = 0; i < i1687.length; i += 2) {
  request.r(i1687[i + 0], i1687[i + 1], 2, i1686, '')
  }
  i1682.m_fontMaterials = i1686
  i1682.m_fontColor32 = UnityEngine.Color32.ConstructColor(i1683[17], i1683[18], i1683[19], i1683[20])
  i1682.m_fontColor = new pc.Color(i1683[21], i1683[22], i1683[23], i1683[24])
  i1682.m_enableVertexGradient = !!i1683[25]
  i1682.m_colorMode = i1683[26]
  i1682.m_fontColorGradient = request.d('TMPro.VertexGradient', i1683[27], i1682.m_fontColorGradient)
  request.r(i1683[28], i1683[29], 0, i1682, 'm_fontColorGradientPreset')
  request.r(i1683[30], i1683[31], 0, i1682, 'm_spriteAsset')
  i1682.m_tintAllSprites = !!i1683[32]
  request.r(i1683[33], i1683[34], 0, i1682, 'm_StyleSheet')
  i1682.m_TextStyleHashCode = i1683[35]
  i1682.m_overrideHtmlColors = !!i1683[36]
  i1682.m_faceColor = UnityEngine.Color32.ConstructColor(i1683[37], i1683[38], i1683[39], i1683[40])
  i1682.m_fontSize = i1683[41]
  i1682.m_fontSizeBase = i1683[42]
  i1682.m_fontWeight = i1683[43]
  i1682.m_enableAutoSizing = !!i1683[44]
  i1682.m_fontSizeMin = i1683[45]
  i1682.m_fontSizeMax = i1683[46]
  i1682.m_fontStyle = i1683[47]
  i1682.m_HorizontalAlignment = i1683[48]
  i1682.m_VerticalAlignment = i1683[49]
  i1682.m_textAlignment = i1683[50]
  i1682.m_characterSpacing = i1683[51]
  i1682.m_wordSpacing = i1683[52]
  i1682.m_lineSpacing = i1683[53]
  i1682.m_lineSpacingMax = i1683[54]
  i1682.m_paragraphSpacing = i1683[55]
  i1682.m_charWidthMaxAdj = i1683[56]
  i1682.m_enableWordWrapping = !!i1683[57]
  i1682.m_wordWrappingRatios = i1683[58]
  i1682.m_overflowMode = i1683[59]
  request.r(i1683[60], i1683[61], 0, i1682, 'm_linkedTextComponent')
  request.r(i1683[62], i1683[63], 0, i1682, 'parentLinkedComponent')
  i1682.m_enableKerning = !!i1683[64]
  i1682.m_enableExtraPadding = !!i1683[65]
  i1682.checkPaddingRequired = !!i1683[66]
  i1682.m_isRichText = !!i1683[67]
  i1682.m_parseCtrlCharacters = !!i1683[68]
  i1682.m_isOrthographic = !!i1683[69]
  i1682.m_isCullingEnabled = !!i1683[70]
  i1682.m_horizontalMapping = i1683[71]
  i1682.m_verticalMapping = i1683[72]
  i1682.m_uvLineOffset = i1683[73]
  i1682.m_geometrySortingOrder = i1683[74]
  i1682.m_IsTextObjectScaleStatic = !!i1683[75]
  i1682.m_VertexBufferAutoSizeReduction = !!i1683[76]
  i1682.m_useMaxVisibleDescender = !!i1683[77]
  i1682.m_pageToDisplay = i1683[78]
  i1682.m_margin = new pc.Vec4( i1683[79], i1683[80], i1683[81], i1683[82] )
  i1682.m_isUsingLegacyAnimationComponent = !!i1683[83]
  i1682.m_isVolumetricText = !!i1683[84]
  request.r(i1683[85], i1683[86], 0, i1682, 'm_Material')
  i1682.m_Maskable = !!i1683[87]
  i1682.m_Color = new pc.Color(i1683[88], i1683[89], i1683[90], i1683[91])
  i1682.m_RaycastTarget = !!i1683[92]
  i1682.m_RaycastPadding = new pc.Vec4( i1683[93], i1683[94], i1683[95], i1683[96] )
  return i1682
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i1688 = root || request.c( 'TMPro.VertexGradient' )
  var i1689 = data
  i1688.topLeft = new pc.Color(i1689[0], i1689[1], i1689[2], i1689[3])
  i1688.topRight = new pc.Color(i1689[4], i1689[5], i1689[6], i1689[7])
  i1688.bottomLeft = new pc.Color(i1689[8], i1689[9], i1689[10], i1689[11])
  i1688.bottomRight = new pc.Color(i1689[12], i1689[13], i1689[14], i1689[15])
  return i1688
}

Deserializers["PNGSequenceUIAnimator"] = function (request, data, root) {
  var i1690 = root || request.c( 'PNGSequenceUIAnimator' )
  var i1691 = data
  var i1693 = i1691[0]
  var i1692 = []
  for(var i = 0; i < i1693.length; i += 2) {
  request.r(i1693[i + 0], i1693[i + 1], 2, i1692, '')
  }
  i1690.frames = i1692
  i1690.frameRate = i1691[1]
  i1690.imgNum = i1691[2]
  return i1690
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1696 = root || request.c( 'UnityEngine.UI.Button' )
  var i1697 = data
  i1696.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1697[0], i1696.m_OnClick)
  i1696.m_Navigation = request.d('UnityEngine.UI.Navigation', i1697[1], i1696.m_Navigation)
  i1696.m_Transition = i1697[2]
  i1696.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1697[3], i1696.m_Colors)
  i1696.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1697[4], i1696.m_SpriteState)
  i1696.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1697[5], i1696.m_AnimationTriggers)
  i1696.m_Interactable = !!i1697[6]
  request.r(i1697[7], i1697[8], 0, i1696, 'm_TargetGraphic')
  return i1696
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1698 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1699 = data
  i1698.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1699[0], i1698.m_PersistentCalls)
  return i1698
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1700 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1701 = data
  var i1703 = i1701[0]
  var i1702 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1703.length; i += 1) {
    i1702.add(request.d('UnityEngine.Events.PersistentCall', i1703[i + 0]));
  }
  i1700.m_Calls = i1702
  return i1700
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1706 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1707 = data
  request.r(i1707[0], i1707[1], 0, i1706, 'm_Target')
  i1706.m_TargetAssemblyTypeName = i1707[2]
  i1706.m_MethodName = i1707[3]
  i1706.m_Mode = i1707[4]
  i1706.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1707[5], i1706.m_Arguments)
  i1706.m_CallState = i1707[6]
  return i1706
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1708 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1709 = data
  request.r(i1709[0], i1709[1], 0, i1708, 'm_ObjectArgument')
  i1708.m_ObjectArgumentAssemblyTypeName = i1709[2]
  i1708.m_IntArgument = i1709[3]
  i1708.m_FloatArgument = i1709[4]
  i1708.m_StringArgument = i1709[5]
  i1708.m_BoolArgument = !!i1709[6]
  return i1708
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1710 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1711 = data
  i1710.m_Mode = i1711[0]
  i1710.m_WrapAround = !!i1711[1]
  request.r(i1711[2], i1711[3], 0, i1710, 'm_SelectOnUp')
  request.r(i1711[4], i1711[5], 0, i1710, 'm_SelectOnDown')
  request.r(i1711[6], i1711[7], 0, i1710, 'm_SelectOnLeft')
  request.r(i1711[8], i1711[9], 0, i1710, 'm_SelectOnRight')
  return i1710
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1712 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1713 = data
  i1712.m_NormalColor = new pc.Color(i1713[0], i1713[1], i1713[2], i1713[3])
  i1712.m_HighlightedColor = new pc.Color(i1713[4], i1713[5], i1713[6], i1713[7])
  i1712.m_PressedColor = new pc.Color(i1713[8], i1713[9], i1713[10], i1713[11])
  i1712.m_SelectedColor = new pc.Color(i1713[12], i1713[13], i1713[14], i1713[15])
  i1712.m_DisabledColor = new pc.Color(i1713[16], i1713[17], i1713[18], i1713[19])
  i1712.m_ColorMultiplier = i1713[20]
  i1712.m_FadeDuration = i1713[21]
  return i1712
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1714 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1715 = data
  request.r(i1715[0], i1715[1], 0, i1714, 'm_HighlightedSprite')
  request.r(i1715[2], i1715[3], 0, i1714, 'm_PressedSprite')
  request.r(i1715[4], i1715[5], 0, i1714, 'm_SelectedSprite')
  request.r(i1715[6], i1715[7], 0, i1714, 'm_DisabledSprite')
  return i1714
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1716 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1717 = data
  i1716.m_NormalTrigger = i1717[0]
  i1716.m_HighlightedTrigger = i1717[1]
  i1716.m_PressedTrigger = i1717[2]
  i1716.m_SelectedTrigger = i1717[3]
  i1716.m_DisabledTrigger = i1717[4]
  return i1716
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i1718 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i1719 = data
  request.r(i1719[0], i1719[1], 0, i1718, 'animatorController')
  request.r(i1719[2], i1719[3], 0, i1718, 'avatar')
  i1718.updateMode = i1719[4]
  i1718.hasTransformHierarchy = !!i1719[5]
  i1718.applyRootMotion = !!i1719[6]
  var i1721 = i1719[7]
  var i1720 = []
  for(var i = 0; i < i1721.length; i += 2) {
  request.r(i1721[i + 0], i1721[i + 1], 2, i1720, '')
  }
  i1718.humanBones = i1720
  i1718.enabled = !!i1719[8]
  return i1718
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1724 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1725 = data
  request.r(i1725[0], i1725[1], 0, i1724, 'm_FirstSelected')
  i1724.m_sendNavigationEvents = !!i1725[2]
  i1724.m_DragThreshold = i1725[3]
  return i1724
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1726 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1727 = data
  i1726.m_HorizontalAxis = i1727[0]
  i1726.m_VerticalAxis = i1727[1]
  i1726.m_SubmitButton = i1727[2]
  i1726.m_CancelButton = i1727[3]
  i1726.m_InputActionsPerSecond = i1727[4]
  i1726.m_RepeatDelay = i1727[5]
  i1726.m_ForceModuleActive = !!i1727[6]
  i1726.m_SendPointerHoverToParent = !!i1727[7]
  return i1726
}

Deserializers["PNGSequenceUIAnimatorGO"] = function (request, data, root) {
  var i1728 = root || request.c( 'PNGSequenceUIAnimatorGO' )
  var i1729 = data
  var i1731 = i1729[0]
  var i1730 = []
  for(var i = 0; i < i1731.length; i += 2) {
  request.r(i1731[i + 0], i1731[i + 1], 2, i1730, '')
  }
  i1728.frames = i1730
  i1728.frameRate = i1729[1]
  i1728.imgNum = i1729[2]
  return i1728
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i1734 = root || request.c( 'UnityEngine.UI.Slider' )
  var i1735 = data
  request.r(i1735[0], i1735[1], 0, i1734, 'm_FillRect')
  request.r(i1735[2], i1735[3], 0, i1734, 'm_HandleRect')
  i1734.m_Direction = i1735[4]
  i1734.m_MinValue = i1735[5]
  i1734.m_MaxValue = i1735[6]
  i1734.m_WholeNumbers = !!i1735[7]
  i1734.m_Value = i1735[8]
  i1734.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i1735[9], i1734.m_OnValueChanged)
  i1734.m_Navigation = request.d('UnityEngine.UI.Navigation', i1735[10], i1734.m_Navigation)
  i1734.m_Transition = i1735[11]
  i1734.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1735[12], i1734.m_Colors)
  i1734.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1735[13], i1734.m_SpriteState)
  i1734.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1735[14], i1734.m_AnimationTriggers)
  i1734.m_Interactable = !!i1735[15]
  request.r(i1735[16], i1735[17], 0, i1734, 'm_TargetGraphic')
  return i1734
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i1736 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i1737 = data
  i1736.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1737[0], i1736.m_PersistentCalls)
  return i1736
}

Deserializers["SliderGrower"] = function (request, data, root) {
  var i1738 = root || request.c( 'SliderGrower' )
  var i1739 = data
  request.r(i1739[0], i1739[1], 0, i1738, 'slider')
  i1738.duration = i1739[2]
  i1738.playOnStart = !!i1739[3]
  return i1738
}

Deserializers["EnableClick"] = function (request, data, root) {
  var i1740 = root || request.c( 'EnableClick' )
  var i1741 = data
  request.r(i1741[0], i1741[1], 0, i1740, 'cov')
  return i1740
}

Deserializers["DraggableImage"] = function (request, data, root) {
  var i1742 = root || request.c( 'DraggableImage' )
  var i1743 = data
  i1742.originalPosition = new pc.Vec3( i1743[0], i1743[1], i1743[2] )
  request.r(i1743[3], i1743[4], 0, i1742, 'tileID')
  i1742.dragLimit = i1743[5]
  request.r(i1743[6], i1743[7], 0, i1742, 'dragLayer')
  return i1742
}

Deserializers["PromtPopUp1"] = function (request, data, root) {
  var i1744 = root || request.c( 'PromtPopUp1' )
  var i1745 = data
  i1744.DestroyGameObject = !!i1745[0]
  return i1744
}

Deserializers["GridManager"] = function (request, data, root) {
  var i1746 = root || request.c( 'GridManager' )
  var i1747 = data
  var i1749 = i1747[0]
  var i1748 = new (System.Collections.Generic.List$1(Bridge.ns('DraggableImage')))
  for(var i = 0; i < i1749.length; i += 2) {
  request.r(i1749[i + 0], i1749[i + 1], 1, i1748, '')
  }
  i1746.imageRow = i1748
  return i1746
}

Deserializers["TaskManager"] = function (request, data, root) {
  var i1752 = root || request.c( 'TaskManager' )
  var i1753 = data
  return i1752
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i1754 = root || request.c( 'AudioManager' )
  var i1755 = data
  request.r(i1755[0], i1755[1], 0, i1754, 'library')
  i1754.sfxPoolSize = i1755[2]
  return i1754
}

Deserializers["StartClickHandler"] = function (request, data, root) {
  var i1756 = root || request.c( 'StartClickHandler' )
  var i1757 = data
  return i1756
}

Deserializers["ButtonPulse"] = function (request, data, root) {
  var i1758 = root || request.c( 'ButtonPulse' )
  var i1759 = data
  i1758.scaleAmount = i1759[0]
  i1758.pulseDuration = i1759[1]
  return i1758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1761 = data
  i1760.ambientIntensity = i1761[0]
  i1760.reflectionIntensity = i1761[1]
  i1760.ambientMode = i1761[2]
  i1760.ambientLight = new pc.Color(i1761[3], i1761[4], i1761[5], i1761[6])
  i1760.ambientSkyColor = new pc.Color(i1761[7], i1761[8], i1761[9], i1761[10])
  i1760.ambientGroundColor = new pc.Color(i1761[11], i1761[12], i1761[13], i1761[14])
  i1760.ambientEquatorColor = new pc.Color(i1761[15], i1761[16], i1761[17], i1761[18])
  i1760.fogColor = new pc.Color(i1761[19], i1761[20], i1761[21], i1761[22])
  i1760.fogEndDistance = i1761[23]
  i1760.fogStartDistance = i1761[24]
  i1760.fogDensity = i1761[25]
  i1760.fog = !!i1761[26]
  request.r(i1761[27], i1761[28], 0, i1760, 'skybox')
  i1760.fogMode = i1761[29]
  var i1763 = i1761[30]
  var i1762 = []
  for(var i = 0; i < i1763.length; i += 1) {
    i1762.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1763[i + 0]) );
  }
  i1760.lightmaps = i1762
  i1760.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1761[31], i1760.lightProbes)
  i1760.lightmapsMode = i1761[32]
  i1760.mixedBakeMode = i1761[33]
  i1760.environmentLightingMode = i1761[34]
  i1760.ambientProbe = new pc.SphericalHarmonicsL2(i1761[35])
  i1760.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i1761[36])
  i1760.useReferenceAmbientProbe = !!i1761[37]
  request.r(i1761[38], i1761[39], 0, i1760, 'customReflection')
  request.r(i1761[40], i1761[41], 0, i1760, 'defaultReflection')
  i1760.defaultReflectionMode = i1761[42]
  i1760.defaultReflectionResolution = i1761[43]
  i1760.sunLightObjectId = i1761[44]
  i1760.pixelLightCount = i1761[45]
  i1760.defaultReflectionHDR = !!i1761[46]
  i1760.hasLightDataAsset = !!i1761[47]
  i1760.hasManualGenerate = !!i1761[48]
  return i1760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1766 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1767 = data
  request.r(i1767[0], i1767[1], 0, i1766, 'lightmapColor')
  request.r(i1767[2], i1767[3], 0, i1766, 'lightmapDirection')
  return i1766
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1768 = root || new UnityEngine.LightProbes()
  var i1769 = data
  return i1768
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1776 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1777 = data
  var i1779 = i1777[0]
  var i1778 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1779.length; i += 1) {
    i1778.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1779[i + 0]));
  }
  i1776.ShaderCompilationErrors = i1778
  i1776.name = i1777[1]
  i1776.guid = i1777[2]
  var i1781 = i1777[3]
  var i1780 = []
  for(var i = 0; i < i1781.length; i += 1) {
    i1780.push( i1781[i + 0] );
  }
  i1776.shaderDefinedKeywords = i1780
  var i1783 = i1777[4]
  var i1782 = []
  for(var i = 0; i < i1783.length; i += 1) {
    i1782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1783[i + 0]) );
  }
  i1776.passes = i1782
  var i1785 = i1777[5]
  var i1784 = []
  for(var i = 0; i < i1785.length; i += 1) {
    i1784.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1785[i + 0]) );
  }
  i1776.usePasses = i1784
  var i1787 = i1777[6]
  var i1786 = []
  for(var i = 0; i < i1787.length; i += 1) {
    i1786.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1787[i + 0]) );
  }
  i1776.defaultParameterValues = i1786
  request.r(i1777[7], i1777[8], 0, i1776, 'unityFallbackShader')
  i1776.readDepth = !!i1777[9]
  i1776.isCreatedByShaderGraph = !!i1777[10]
  i1776.compiled = !!i1777[11]
  return i1776
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1790 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1791 = data
  i1790.shaderName = i1791[0]
  i1790.errorMessage = i1791[1]
  return i1790
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1796 = root || new pc.UnityShaderPass()
  var i1797 = data
  i1796.id = i1797[0]
  i1796.subShaderIndex = i1797[1]
  i1796.name = i1797[2]
  i1796.passType = i1797[3]
  i1796.grabPassTextureName = i1797[4]
  i1796.usePass = !!i1797[5]
  i1796.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[6], i1796.zTest)
  i1796.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[7], i1796.zWrite)
  i1796.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[8], i1796.culling)
  i1796.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1797[9], i1796.blending)
  i1796.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1797[10], i1796.alphaBlending)
  i1796.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[11], i1796.colorWriteMask)
  i1796.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[12], i1796.offsetUnits)
  i1796.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[13], i1796.offsetFactor)
  i1796.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[14], i1796.stencilRef)
  i1796.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[15], i1796.stencilReadMask)
  i1796.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1797[16], i1796.stencilWriteMask)
  i1796.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1797[17], i1796.stencilOp)
  i1796.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1797[18], i1796.stencilOpFront)
  i1796.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1797[19], i1796.stencilOpBack)
  var i1799 = i1797[20]
  var i1798 = []
  for(var i = 0; i < i1799.length; i += 1) {
    i1798.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1799[i + 0]) );
  }
  i1796.tags = i1798
  var i1801 = i1797[21]
  var i1800 = []
  for(var i = 0; i < i1801.length; i += 1) {
    i1800.push( i1801[i + 0] );
  }
  i1796.passDefinedKeywords = i1800
  var i1803 = i1797[22]
  var i1802 = []
  for(var i = 0; i < i1803.length; i += 1) {
    i1802.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1803[i + 0]) );
  }
  i1796.passDefinedKeywordGroups = i1802
  var i1805 = i1797[23]
  var i1804 = []
  for(var i = 0; i < i1805.length; i += 1) {
    i1804.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1805[i + 0]) );
  }
  i1796.variants = i1804
  var i1807 = i1797[24]
  var i1806 = []
  for(var i = 0; i < i1807.length; i += 1) {
    i1806.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1807[i + 0]) );
  }
  i1796.excludedVariants = i1806
  i1796.hasDepthReader = !!i1797[25]
  return i1796
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1808 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1809 = data
  i1808.val = i1809[0]
  i1808.name = i1809[1]
  return i1808
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1811 = data
  i1810.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1811[0], i1810.src)
  i1810.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1811[1], i1810.dst)
  i1810.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1811[2], i1810.op)
  return i1810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1813 = data
  i1812.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1813[0], i1812.pass)
  i1812.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1813[1], i1812.fail)
  i1812.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1813[2], i1812.zFail)
  i1812.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1813[3], i1812.comp)
  return i1812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1816 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1817 = data
  i1816.name = i1817[0]
  i1816.value = i1817[1]
  return i1816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1820 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1821 = data
  var i1823 = i1821[0]
  var i1822 = []
  for(var i = 0; i < i1823.length; i += 1) {
    i1822.push( i1823[i + 0] );
  }
  i1820.keywords = i1822
  i1820.hasDiscard = !!i1821[1]
  return i1820
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1826 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1827 = data
  i1826.passId = i1827[0]
  i1826.subShaderIndex = i1827[1]
  var i1829 = i1827[2]
  var i1828 = []
  for(var i = 0; i < i1829.length; i += 1) {
    i1828.push( i1829[i + 0] );
  }
  i1826.keywords = i1828
  i1826.vertexProgram = i1827[3]
  i1826.fragmentProgram = i1827[4]
  i1826.exportedForWebGl2 = !!i1827[5]
  i1826.readDepth = !!i1827[6]
  return i1826
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1832 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1833 = data
  request.r(i1833[0], i1833[1], 0, i1832, 'shader')
  i1832.pass = i1833[2]
  return i1832
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1836 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1837 = data
  i1836.name = i1837[0]
  i1836.type = i1837[1]
  i1836.value = new pc.Vec4( i1837[2], i1837[3], i1837[4], i1837[5] )
  i1836.textureValue = i1837[6]
  i1836.shaderPropertyFlag = i1837[7]
  return i1836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1839 = data
  i1838.name = i1839[0]
  request.r(i1839[1], i1839[2], 0, i1838, 'texture')
  i1838.aabb = i1839[3]
  i1838.vertices = i1839[4]
  i1838.triangles = i1839[5]
  i1838.textureRect = UnityEngine.Rect.MinMaxRect(i1839[6], i1839[7], i1839[8], i1839[9])
  i1838.packedRect = UnityEngine.Rect.MinMaxRect(i1839[10], i1839[11], i1839[12], i1839[13])
  i1838.border = new pc.Vec4( i1839[14], i1839[15], i1839[16], i1839[17] )
  i1838.transparency = i1839[18]
  i1838.bounds = i1839[19]
  i1838.pixelsPerUnit = i1839[20]
  i1838.textureWidth = i1839[21]
  i1838.textureHeight = i1839[22]
  i1838.nativeSize = new pc.Vec2( i1839[23], i1839[24] )
  i1838.pivot = new pc.Vec2( i1839[25], i1839[26] )
  i1838.textureRectOffset = new pc.Vec2( i1839[27], i1839[28] )
  return i1838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1841 = data
  i1840.name = i1841[0]
  return i1840
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1842 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1843 = data
  i1842.name = i1843[0]
  i1842.wrapMode = i1843[1]
  i1842.isLooping = !!i1843[2]
  i1842.length = i1843[3]
  var i1845 = i1843[4]
  var i1844 = []
  for(var i = 0; i < i1845.length; i += 1) {
    i1844.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1845[i + 0]) );
  }
  i1842.curves = i1844
  var i1847 = i1843[5]
  var i1846 = []
  for(var i = 0; i < i1847.length; i += 1) {
    i1846.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1847[i + 0]) );
  }
  i1842.events = i1846
  i1842.halfPrecision = !!i1843[6]
  i1842._frameRate = i1843[7]
  i1842.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1843[8], i1842.localBounds)
  i1842.hasMuscleCurves = !!i1843[9]
  var i1849 = i1843[10]
  var i1848 = []
  for(var i = 0; i < i1849.length; i += 1) {
    i1848.push( i1849[i + 0] );
  }
  i1842.clipMuscleConstant = i1848
  i1842.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1843[11], i1842.clipBindingConstant)
  return i1842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1852 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1853 = data
  i1852.path = i1853[0]
  i1852.hash = i1853[1]
  i1852.componentType = i1853[2]
  i1852.property = i1853[3]
  i1852.keys = i1853[4]
  var i1855 = i1853[5]
  var i1854 = []
  for(var i = 0; i < i1855.length; i += 1) {
    i1854.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1855[i + 0]) );
  }
  i1852.objectReferenceKeys = i1854
  return i1852
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1859 = data
  i1858.time = i1859[0]
  request.r(i1859[1], i1859[2], 0, i1858, 'value')
  return i1858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1863 = data
  i1862.functionName = i1863[0]
  i1862.floatParameter = i1863[1]
  i1862.intParameter = i1863[2]
  i1862.stringParameter = i1863[3]
  request.r(i1863[4], i1863[5], 0, i1862, 'objectReferenceParameter')
  i1862.time = i1863[6]
  return i1862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1865 = data
  i1864.center = new pc.Vec3( i1865[0], i1865[1], i1865[2] )
  i1864.extends = new pc.Vec3( i1865[3], i1865[4], i1865[5] )
  return i1864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1868 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1869 = data
  var i1871 = i1869[0]
  var i1870 = []
  for(var i = 0; i < i1871.length; i += 1) {
    i1870.push( i1871[i + 0] );
  }
  i1868.genericBindings = i1870
  var i1873 = i1869[1]
  var i1872 = []
  for(var i = 0; i < i1873.length; i += 1) {
    i1872.push( i1873[i + 0] );
  }
  i1868.pptrCurveMapping = i1872
  return i1868
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1875 = data
  i1874.name = i1875[0]
  i1874.ascent = i1875[1]
  i1874.originalLineHeight = i1875[2]
  i1874.fontSize = i1875[3]
  var i1877 = i1875[4]
  var i1876 = []
  for(var i = 0; i < i1877.length; i += 1) {
    i1876.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1877[i + 0]) );
  }
  i1874.characterInfo = i1876
  request.r(i1875[5], i1875[6], 0, i1874, 'texture')
  i1874.originalFontSize = i1875[7]
  return i1874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1881 = data
  i1880.index = i1881[0]
  i1880.advance = i1881[1]
  i1880.bearing = i1881[2]
  i1880.glyphWidth = i1881[3]
  i1880.glyphHeight = i1881[4]
  i1880.minX = i1881[5]
  i1880.maxX = i1881[6]
  i1880.minY = i1881[7]
  i1880.maxY = i1881[8]
  i1880.uvBottomLeftX = i1881[9]
  i1880.uvBottomLeftY = i1881[10]
  i1880.uvBottomRightX = i1881[11]
  i1880.uvBottomRightY = i1881[12]
  i1880.uvTopLeftX = i1881[13]
  i1880.uvTopLeftY = i1881[14]
  i1880.uvTopRightX = i1881[15]
  i1880.uvTopRightY = i1881[16]
  return i1880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1883 = data
  i1882.name = i1883[0]
  var i1885 = i1883[1]
  var i1884 = []
  for(var i = 0; i < i1885.length; i += 1) {
    i1884.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1885[i + 0]) );
  }
  i1882.layers = i1884
  var i1887 = i1883[2]
  var i1886 = []
  for(var i = 0; i < i1887.length; i += 1) {
    i1886.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1887[i + 0]) );
  }
  i1882.parameters = i1886
  i1882.animationClips = i1883[3]
  i1882.avatarUnsupported = i1883[4]
  return i1882
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1891 = data
  i1890.name = i1891[0]
  i1890.defaultWeight = i1891[1]
  i1890.blendingMode = i1891[2]
  i1890.avatarMask = i1891[3]
  i1890.syncedLayerIndex = i1891[4]
  i1890.syncedLayerAffectsTiming = !!i1891[5]
  i1890.syncedLayers = i1891[6]
  i1890.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1891[7], i1890.stateMachine)
  return i1890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1893 = data
  i1892.id = i1893[0]
  i1892.name = i1893[1]
  i1892.path = i1893[2]
  var i1895 = i1893[3]
  var i1894 = []
  for(var i = 0; i < i1895.length; i += 1) {
    i1894.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1895[i + 0]) );
  }
  i1892.states = i1894
  var i1897 = i1893[4]
  var i1896 = []
  for(var i = 0; i < i1897.length; i += 1) {
    i1896.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1897[i + 0]) );
  }
  i1892.machines = i1896
  var i1899 = i1893[5]
  var i1898 = []
  for(var i = 0; i < i1899.length; i += 1) {
    i1898.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1899[i + 0]) );
  }
  i1892.entryStateTransitions = i1898
  var i1901 = i1893[6]
  var i1900 = []
  for(var i = 0; i < i1901.length; i += 1) {
    i1900.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1901[i + 0]) );
  }
  i1892.exitStateTransitions = i1900
  var i1903 = i1893[7]
  var i1902 = []
  for(var i = 0; i < i1903.length; i += 1) {
    i1902.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1903[i + 0]) );
  }
  i1892.anyStateTransitions = i1902
  i1892.defaultStateId = i1893[8]
  return i1892
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1907 = data
  i1906.id = i1907[0]
  i1906.name = i1907[1]
  i1906.cycleOffset = i1907[2]
  i1906.cycleOffsetParameter = i1907[3]
  i1906.cycleOffsetParameterActive = !!i1907[4]
  i1906.mirror = !!i1907[5]
  i1906.mirrorParameter = i1907[6]
  i1906.mirrorParameterActive = !!i1907[7]
  i1906.motionId = i1907[8]
  i1906.nameHash = i1907[9]
  i1906.fullPathHash = i1907[10]
  i1906.speed = i1907[11]
  i1906.speedParameter = i1907[12]
  i1906.speedParameterActive = !!i1907[13]
  i1906.tag = i1907[14]
  i1906.tagHash = i1907[15]
  i1906.writeDefaultValues = !!i1907[16]
  var i1909 = i1907[17]
  var i1908 = []
  for(var i = 0; i < i1909.length; i += 2) {
  request.r(i1909[i + 0], i1909[i + 1], 2, i1908, '')
  }
  i1906.behaviours = i1908
  var i1911 = i1907[18]
  var i1910 = []
  for(var i = 0; i < i1911.length; i += 1) {
    i1910.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1911[i + 0]) );
  }
  i1906.transitions = i1910
  return i1906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1917 = data
  i1916.fullPath = i1917[0]
  i1916.canTransitionToSelf = !!i1917[1]
  i1916.duration = i1917[2]
  i1916.exitTime = i1917[3]
  i1916.hasExitTime = !!i1917[4]
  i1916.hasFixedDuration = !!i1917[5]
  i1916.interruptionSource = i1917[6]
  i1916.offset = i1917[7]
  i1916.orderedInterruption = !!i1917[8]
  i1916.destinationStateId = i1917[9]
  i1916.isExit = !!i1917[10]
  i1916.mute = !!i1917[11]
  i1916.solo = !!i1917[12]
  var i1919 = i1917[13]
  var i1918 = []
  for(var i = 0; i < i1919.length; i += 1) {
    i1918.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1919[i + 0]) );
  }
  i1916.conditions = i1918
  return i1916
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1924 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1925 = data
  i1924.destinationStateId = i1925[0]
  i1924.isExit = !!i1925[1]
  i1924.mute = !!i1925[2]
  i1924.solo = !!i1925[3]
  var i1927 = i1925[4]
  var i1926 = []
  for(var i = 0; i < i1927.length; i += 1) {
    i1926.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1927[i + 0]) );
  }
  i1924.conditions = i1926
  return i1924
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1930 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1931 = data
  i1930.defaultBool = !!i1931[0]
  i1930.defaultFloat = i1931[1]
  i1930.defaultInt = i1931[2]
  i1930.name = i1931[3]
  i1930.nameHash = i1931[4]
  i1930.type = i1931[5]
  return i1930
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1932 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1933 = data
  i1932.name = i1933[0]
  i1932.bytes64 = i1933[1]
  i1932.data = i1933[2]
  return i1932
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1934 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1935 = data
  i1934.hashCode = i1935[0]
  request.r(i1935[1], i1935[2], 0, i1934, 'material')
  i1934.materialHashCode = i1935[3]
  request.r(i1935[4], i1935[5], 0, i1934, 'atlas')
  i1934.normalStyle = i1935[6]
  i1934.normalSpacingOffset = i1935[7]
  i1934.boldStyle = i1935[8]
  i1934.boldSpacing = i1935[9]
  i1934.italicStyle = i1935[10]
  i1934.tabSize = i1935[11]
  i1934.m_Version = i1935[12]
  i1934.m_SourceFontFileGUID = i1935[13]
  request.r(i1935[14], i1935[15], 0, i1934, 'm_SourceFontFile_EditorRef')
  request.r(i1935[16], i1935[17], 0, i1934, 'm_SourceFontFile')
  i1934.m_AtlasPopulationMode = i1935[18]
  i1934.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1935[19], i1934.m_FaceInfo)
  var i1937 = i1935[20]
  var i1936 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1937.length; i += 1) {
    i1936.add(request.d('UnityEngine.TextCore.Glyph', i1937[i + 0]));
  }
  i1934.m_GlyphTable = i1936
  var i1939 = i1935[21]
  var i1938 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1939.length; i += 1) {
    i1938.add(request.d('TMPro.TMP_Character', i1939[i + 0]));
  }
  i1934.m_CharacterTable = i1938
  var i1941 = i1935[22]
  var i1940 = []
  for(var i = 0; i < i1941.length; i += 2) {
  request.r(i1941[i + 0], i1941[i + 1], 2, i1940, '')
  }
  i1934.m_AtlasTextures = i1940
  i1934.m_AtlasTextureIndex = i1935[23]
  i1934.m_IsMultiAtlasTexturesEnabled = !!i1935[24]
  i1934.m_ClearDynamicDataOnBuild = !!i1935[25]
  var i1943 = i1935[26]
  var i1942 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1943.length; i += 1) {
    i1942.add(request.d('UnityEngine.TextCore.GlyphRect', i1943[i + 0]));
  }
  i1934.m_UsedGlyphRects = i1942
  var i1945 = i1935[27]
  var i1944 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1945.length; i += 1) {
    i1944.add(request.d('UnityEngine.TextCore.GlyphRect', i1945[i + 0]));
  }
  i1934.m_FreeGlyphRects = i1944
  i1934.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1935[28], i1934.m_fontInfo)
  i1934.m_AtlasWidth = i1935[29]
  i1934.m_AtlasHeight = i1935[30]
  i1934.m_AtlasPadding = i1935[31]
  i1934.m_AtlasRenderMode = i1935[32]
  var i1947 = i1935[33]
  var i1946 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1947.length; i += 1) {
    i1946.add(request.d('TMPro.TMP_Glyph', i1947[i + 0]));
  }
  i1934.m_glyphInfoList = i1946
  i1934.m_KerningTable = request.d('TMPro.KerningTable', i1935[34], i1934.m_KerningTable)
  i1934.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1935[35], i1934.m_FontFeatureTable)
  var i1949 = i1935[36]
  var i1948 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1949.length; i += 2) {
  request.r(i1949[i + 0], i1949[i + 1], 1, i1948, '')
  }
  i1934.fallbackFontAssets = i1948
  var i1951 = i1935[37]
  var i1950 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1951.length; i += 2) {
  request.r(i1951[i + 0], i1951[i + 1], 1, i1950, '')
  }
  i1934.m_FallbackFontAssetTable = i1950
  i1934.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1935[38], i1934.m_CreationSettings)
  var i1953 = i1935[39]
  var i1952 = []
  for(var i = 0; i < i1953.length; i += 1) {
    i1952.push( request.d('TMPro.TMP_FontWeightPair', i1953[i + 0]) );
  }
  i1934.m_FontWeightTable = i1952
  var i1955 = i1935[40]
  var i1954 = []
  for(var i = 0; i < i1955.length; i += 1) {
    i1954.push( request.d('TMPro.TMP_FontWeightPair', i1955[i + 0]) );
  }
  i1934.fontWeights = i1954
  return i1934
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1956 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1957 = data
  i1956.m_FaceIndex = i1957[0]
  i1956.m_FamilyName = i1957[1]
  i1956.m_StyleName = i1957[2]
  i1956.m_PointSize = i1957[3]
  i1956.m_Scale = i1957[4]
  i1956.m_UnitsPerEM = i1957[5]
  i1956.m_LineHeight = i1957[6]
  i1956.m_AscentLine = i1957[7]
  i1956.m_CapLine = i1957[8]
  i1956.m_MeanLine = i1957[9]
  i1956.m_Baseline = i1957[10]
  i1956.m_DescentLine = i1957[11]
  i1956.m_SuperscriptOffset = i1957[12]
  i1956.m_SuperscriptSize = i1957[13]
  i1956.m_SubscriptOffset = i1957[14]
  i1956.m_SubscriptSize = i1957[15]
  i1956.m_UnderlineOffset = i1957[16]
  i1956.m_UnderlineThickness = i1957[17]
  i1956.m_StrikethroughOffset = i1957[18]
  i1956.m_StrikethroughThickness = i1957[19]
  i1956.m_TabWidth = i1957[20]
  return i1956
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1960 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1961 = data
  i1960.m_Index = i1961[0]
  i1960.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1961[1], i1960.m_Metrics)
  i1960.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1961[2], i1960.m_GlyphRect)
  i1960.m_Scale = i1961[3]
  i1960.m_AtlasIndex = i1961[4]
  i1960.m_ClassDefinitionType = i1961[5]
  return i1960
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1962 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1963 = data
  i1962.m_Width = i1963[0]
  i1962.m_Height = i1963[1]
  i1962.m_HorizontalBearingX = i1963[2]
  i1962.m_HorizontalBearingY = i1963[3]
  i1962.m_HorizontalAdvance = i1963[4]
  return i1962
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1964 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1965 = data
  i1964.m_X = i1965[0]
  i1964.m_Y = i1965[1]
  i1964.m_Width = i1965[2]
  i1964.m_Height = i1965[3]
  return i1964
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1968 = root || request.c( 'TMPro.TMP_Character' )
  var i1969 = data
  i1968.m_ElementType = i1969[0]
  i1968.m_Unicode = i1969[1]
  i1968.m_GlyphIndex = i1969[2]
  i1968.m_Scale = i1969[3]
  return i1968
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1974 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1975 = data
  i1974.Name = i1975[0]
  i1974.PointSize = i1975[1]
  i1974.Scale = i1975[2]
  i1974.CharacterCount = i1975[3]
  i1974.LineHeight = i1975[4]
  i1974.Baseline = i1975[5]
  i1974.Ascender = i1975[6]
  i1974.CapHeight = i1975[7]
  i1974.Descender = i1975[8]
  i1974.CenterLine = i1975[9]
  i1974.SuperscriptOffset = i1975[10]
  i1974.SubscriptOffset = i1975[11]
  i1974.SubSize = i1975[12]
  i1974.Underline = i1975[13]
  i1974.UnderlineThickness = i1975[14]
  i1974.strikethrough = i1975[15]
  i1974.strikethroughThickness = i1975[16]
  i1974.TabWidth = i1975[17]
  i1974.Padding = i1975[18]
  i1974.AtlasWidth = i1975[19]
  i1974.AtlasHeight = i1975[20]
  return i1974
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1978 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1979 = data
  i1978.id = i1979[0]
  i1978.x = i1979[1]
  i1978.y = i1979[2]
  i1978.width = i1979[3]
  i1978.height = i1979[4]
  i1978.xOffset = i1979[5]
  i1978.yOffset = i1979[6]
  i1978.xAdvance = i1979[7]
  i1978.scale = i1979[8]
  return i1978
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1980 = root || request.c( 'TMPro.KerningTable' )
  var i1981 = data
  var i1983 = i1981[0]
  var i1982 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1983.length; i += 1) {
    i1982.add(request.d('TMPro.KerningPair', i1983[i + 0]));
  }
  i1980.kerningPairs = i1982
  return i1980
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1986 = root || request.c( 'TMPro.KerningPair' )
  var i1987 = data
  i1986.xOffset = i1987[0]
  i1986.m_FirstGlyph = i1987[1]
  i1986.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1987[2], i1986.m_FirstGlyphAdjustments)
  i1986.m_SecondGlyph = i1987[3]
  i1986.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1987[4], i1986.m_SecondGlyphAdjustments)
  i1986.m_IgnoreSpacingAdjustments = !!i1987[5]
  return i1986
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1988 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1989 = data
  var i1991 = i1989[0]
  var i1990 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1991.length; i += 1) {
    i1990.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i1991[i + 0]));
  }
  i1988.m_GlyphPairAdjustmentRecords = i1990
  return i1988
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1994 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i1995 = data
  i1994.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1995[0], i1994.m_FirstAdjustmentRecord)
  i1994.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1995[1], i1994.m_SecondAdjustmentRecord)
  i1994.m_FeatureLookupFlags = i1995[2]
  return i1994
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1998 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1999 = data
  i1998.sourceFontFileName = i1999[0]
  i1998.sourceFontFileGUID = i1999[1]
  i1998.pointSizeSamplingMode = i1999[2]
  i1998.pointSize = i1999[3]
  i1998.padding = i1999[4]
  i1998.packingMode = i1999[5]
  i1998.atlasWidth = i1999[6]
  i1998.atlasHeight = i1999[7]
  i1998.characterSetSelectionMode = i1999[8]
  i1998.characterSequence = i1999[9]
  i1998.referencedFontAssetGUID = i1999[10]
  i1998.referencedTextAssetGUID = i1999[11]
  i1998.fontStyle = i1999[12]
  i1998.fontStyleModifier = i1999[13]
  i1998.renderMode = i1999[14]
  i1998.includeFontFeatures = !!i1999[15]
  return i1998
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i2002 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i2003 = data
  request.r(i2003[0], i2003[1], 0, i2002, 'regularTypeface')
  request.r(i2003[2], i2003[3], 0, i2002, 'italicTypeface')
  return i2002
}

Deserializers["AudioLibrary"] = function (request, data, root) {
  var i2004 = root || request.c( 'AudioLibrary' )
  var i2005 = data
  var i2007 = i2005[0]
  var i2006 = new (System.Collections.Generic.List$1(Bridge.ns('AudioLibrary+ClipEntry')))
  for(var i = 0; i < i2007.length; i += 1) {
    i2006.add(request.d('AudioLibrary+ClipEntry', i2007[i + 0]));
  }
  i2004.clips = i2006
  return i2004
}

Deserializers["AudioLibrary+ClipEntry"] = function (request, data, root) {
  var i2010 = root || request.c( 'AudioLibrary+ClipEntry' )
  var i2011 = data
  i2010.key = i2011[0]
  i2010.channel = i2011[1]
  request.r(i2011[2], i2011[3], 0, i2010, 'clip')
  i2010.volume = i2011[4]
  i2010.loop = !!i2011[5]
  return i2010
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i2012 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i2013 = data
  i2012.useSafeMode = !!i2013[0]
  i2012.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i2013[1], i2012.safeModeOptions)
  i2012.timeScale = i2013[2]
  i2012.unscaledTimeScale = i2013[3]
  i2012.useSmoothDeltaTime = !!i2013[4]
  i2012.maxSmoothUnscaledTime = i2013[5]
  i2012.rewindCallbackMode = i2013[6]
  i2012.showUnityEditorReport = !!i2013[7]
  i2012.logBehaviour = i2013[8]
  i2012.drawGizmos = !!i2013[9]
  i2012.defaultRecyclable = !!i2013[10]
  i2012.defaultAutoPlay = i2013[11]
  i2012.defaultUpdateType = i2013[12]
  i2012.defaultTimeScaleIndependent = !!i2013[13]
  i2012.defaultEaseType = i2013[14]
  i2012.defaultEaseOvershootOrAmplitude = i2013[15]
  i2012.defaultEasePeriod = i2013[16]
  i2012.defaultAutoKill = !!i2013[17]
  i2012.defaultLoopType = i2013[18]
  i2012.debugMode = !!i2013[19]
  i2012.debugStoreTargetId = !!i2013[20]
  i2012.showPreviewPanel = !!i2013[21]
  i2012.storeSettingsLocation = i2013[22]
  i2012.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i2013[23], i2012.modules)
  i2012.createASMDEF = !!i2013[24]
  i2012.showPlayingTweens = !!i2013[25]
  i2012.showPausedTweens = !!i2013[26]
  return i2012
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i2014 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i2015 = data
  i2014.logBehaviour = i2015[0]
  i2014.nestedTweenFailureBehaviour = i2015[1]
  return i2014
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i2016 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i2017 = data
  i2016.showPanel = !!i2017[0]
  i2016.audioEnabled = !!i2017[1]
  i2016.physicsEnabled = !!i2017[2]
  i2016.physics2DEnabled = !!i2017[3]
  i2016.spriteEnabled = !!i2017[4]
  i2016.uiEnabled = !!i2017[5]
  i2016.textMeshProEnabled = !!i2017[6]
  i2016.tk2DEnabled = !!i2017[7]
  i2016.deAudioEnabled = !!i2017[8]
  i2016.deUnityExtendedEnabled = !!i2017[9]
  i2016.epoOutlineEnabled = !!i2017[10]
  return i2016
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i2018 = root || request.c( 'TMPro.TMP_Settings' )
  var i2019 = data
  i2018.m_enableWordWrapping = !!i2019[0]
  i2018.m_enableKerning = !!i2019[1]
  i2018.m_enableExtraPadding = !!i2019[2]
  i2018.m_enableTintAllSprites = !!i2019[3]
  i2018.m_enableParseEscapeCharacters = !!i2019[4]
  i2018.m_EnableRaycastTarget = !!i2019[5]
  i2018.m_GetFontFeaturesAtRuntime = !!i2019[6]
  i2018.m_missingGlyphCharacter = i2019[7]
  i2018.m_warningsDisabled = !!i2019[8]
  request.r(i2019[9], i2019[10], 0, i2018, 'm_defaultFontAsset')
  i2018.m_defaultFontAssetPath = i2019[11]
  i2018.m_defaultFontSize = i2019[12]
  i2018.m_defaultAutoSizeMinRatio = i2019[13]
  i2018.m_defaultAutoSizeMaxRatio = i2019[14]
  i2018.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i2019[15], i2019[16] )
  i2018.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i2019[17], i2019[18] )
  i2018.m_autoSizeTextContainer = !!i2019[19]
  i2018.m_IsTextObjectScaleStatic = !!i2019[20]
  var i2021 = i2019[21]
  var i2020 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i2021.length; i += 2) {
  request.r(i2021[i + 0], i2021[i + 1], 1, i2020, '')
  }
  i2018.m_fallbackFontAssets = i2020
  i2018.m_matchMaterialPreset = !!i2019[22]
  request.r(i2019[23], i2019[24], 0, i2018, 'm_defaultSpriteAsset')
  i2018.m_defaultSpriteAssetPath = i2019[25]
  i2018.m_enableEmojiSupport = !!i2019[26]
  i2018.m_MissingCharacterSpriteUnicode = i2019[27]
  i2018.m_defaultColorGradientPresetsPath = i2019[28]
  request.r(i2019[29], i2019[30], 0, i2018, 'm_defaultStyleSheet')
  i2018.m_StyleSheetsResourcePath = i2019[31]
  request.r(i2019[32], i2019[33], 0, i2018, 'm_leadingCharacters')
  request.r(i2019[34], i2019[35], 0, i2018, 'm_followingCharacters')
  i2018.m_UseModernHangulLineBreakingRules = !!i2019[36]
  return i2018
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i2022 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i2023 = data
  i2022.hashCode = i2023[0]
  request.r(i2023[1], i2023[2], 0, i2022, 'material')
  i2022.materialHashCode = i2023[3]
  request.r(i2023[4], i2023[5], 0, i2022, 'spriteSheet')
  var i2025 = i2023[6]
  var i2024 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i2025.length; i += 1) {
    i2024.add(request.d('TMPro.TMP_Sprite', i2025[i + 0]));
  }
  i2022.spriteInfoList = i2024
  var i2027 = i2023[7]
  var i2026 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i2027.length; i += 2) {
  request.r(i2027[i + 0], i2027[i + 1], 1, i2026, '')
  }
  i2022.fallbackSpriteAssets = i2026
  i2022.m_Version = i2023[8]
  i2022.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i2023[9], i2022.m_FaceInfo)
  var i2029 = i2023[10]
  var i2028 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i2029.length; i += 1) {
    i2028.add(request.d('TMPro.TMP_SpriteCharacter', i2029[i + 0]));
  }
  i2022.m_SpriteCharacterTable = i2028
  var i2031 = i2023[11]
  var i2030 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i2031.length; i += 1) {
    i2030.add(request.d('TMPro.TMP_SpriteGlyph', i2031[i + 0]));
  }
  i2022.m_SpriteGlyphTable = i2030
  return i2022
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i2034 = root || request.c( 'TMPro.TMP_Sprite' )
  var i2035 = data
  i2034.name = i2035[0]
  i2034.hashCode = i2035[1]
  i2034.unicode = i2035[2]
  i2034.pivot = new pc.Vec2( i2035[3], i2035[4] )
  request.r(i2035[5], i2035[6], 0, i2034, 'sprite')
  i2034.id = i2035[7]
  i2034.x = i2035[8]
  i2034.y = i2035[9]
  i2034.width = i2035[10]
  i2034.height = i2035[11]
  i2034.xOffset = i2035[12]
  i2034.yOffset = i2035[13]
  i2034.xAdvance = i2035[14]
  i2034.scale = i2035[15]
  return i2034
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i2040 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i2041 = data
  i2040.m_Name = i2041[0]
  i2040.m_HashCode = i2041[1]
  i2040.m_ElementType = i2041[2]
  i2040.m_Unicode = i2041[3]
  i2040.m_GlyphIndex = i2041[4]
  i2040.m_Scale = i2041[5]
  return i2040
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i2044 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i2045 = data
  request.r(i2045[0], i2045[1], 0, i2044, 'sprite')
  i2044.m_Index = i2045[2]
  i2044.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i2045[3], i2044.m_Metrics)
  i2044.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i2045[4], i2044.m_GlyphRect)
  i2044.m_Scale = i2045[5]
  i2044.m_AtlasIndex = i2045[6]
  i2044.m_ClassDefinitionType = i2045[7]
  return i2044
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i2046 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i2047 = data
  var i2049 = i2047[0]
  var i2048 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i2049.length; i += 1) {
    i2048.add(request.d('TMPro.TMP_Style', i2049[i + 0]));
  }
  i2046.m_StyleList = i2048
  return i2046
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i2052 = root || request.c( 'TMPro.TMP_Style' )
  var i2053 = data
  i2052.m_Name = i2053[0]
  i2052.m_HashCode = i2053[1]
  i2052.m_OpeningDefinition = i2053[2]
  i2052.m_ClosingDefinition = i2053[3]
  i2052.m_OpeningTagArray = i2053[4]
  i2052.m_ClosingTagArray = i2053[5]
  i2052.m_OpeningTagUnicodeArray = i2053[6]
  i2052.m_ClosingTagUnicodeArray = i2053[7]
  return i2052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i2054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i2055 = data
  var i2057 = i2055[0]
  var i2056 = []
  for(var i = 0; i < i2057.length; i += 1) {
    i2056.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i2057[i + 0]) );
  }
  i2054.files = i2056
  i2054.componentToPrefabIds = i2055[1]
  return i2054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i2060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i2061 = data
  i2060.path = i2061[0]
  request.r(i2061[1], i2061[2], 0, i2060, 'unityObject')
  return i2060
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i2062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i2063 = data
  var i2065 = i2063[0]
  var i2064 = []
  for(var i = 0; i < i2065.length; i += 1) {
    i2064.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i2065[i + 0]) );
  }
  i2062.scriptsExecutionOrder = i2064
  var i2067 = i2063[1]
  var i2066 = []
  for(var i = 0; i < i2067.length; i += 1) {
    i2066.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i2067[i + 0]) );
  }
  i2062.sortingLayers = i2066
  var i2069 = i2063[2]
  var i2068 = []
  for(var i = 0; i < i2069.length; i += 1) {
    i2068.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i2069[i + 0]) );
  }
  i2062.cullingLayers = i2068
  i2062.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i2063[3], i2062.timeSettings)
  i2062.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i2063[4], i2062.physicsSettings)
  i2062.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i2063[5], i2062.physics2DSettings)
  i2062.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2063[6], i2062.qualitySettings)
  i2062.enableRealtimeShadows = !!i2063[7]
  i2062.enableAutoInstancing = !!i2063[8]
  i2062.enableDynamicBatching = !!i2063[9]
  i2062.lightmapEncodingQuality = i2063[10]
  i2062.desiredColorSpace = i2063[11]
  var i2071 = i2063[12]
  var i2070 = []
  for(var i = 0; i < i2071.length; i += 1) {
    i2070.push( i2071[i + 0] );
  }
  i2062.allTags = i2070
  return i2062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i2074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i2075 = data
  i2074.name = i2075[0]
  i2074.value = i2075[1]
  return i2074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i2078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i2079 = data
  i2078.id = i2079[0]
  i2078.name = i2079[1]
  i2078.value = i2079[2]
  return i2078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i2082 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i2083 = data
  i2082.id = i2083[0]
  i2082.name = i2083[1]
  return i2082
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i2084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i2085 = data
  i2084.fixedDeltaTime = i2085[0]
  i2084.maximumDeltaTime = i2085[1]
  i2084.timeScale = i2085[2]
  i2084.maximumParticleTimestep = i2085[3]
  return i2084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i2086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i2087 = data
  i2086.gravity = new pc.Vec3( i2087[0], i2087[1], i2087[2] )
  i2086.defaultSolverIterations = i2087[3]
  i2086.bounceThreshold = i2087[4]
  i2086.autoSyncTransforms = !!i2087[5]
  i2086.autoSimulation = !!i2087[6]
  var i2089 = i2087[7]
  var i2088 = []
  for(var i = 0; i < i2089.length; i += 1) {
    i2088.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i2089[i + 0]) );
  }
  i2086.collisionMatrix = i2088
  return i2086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i2092 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i2093 = data
  i2092.enabled = !!i2093[0]
  i2092.layerId = i2093[1]
  i2092.otherLayerId = i2093[2]
  return i2092
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i2094 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i2095 = data
  request.r(i2095[0], i2095[1], 0, i2094, 'material')
  i2094.gravity = new pc.Vec2( i2095[2], i2095[3] )
  i2094.positionIterations = i2095[4]
  i2094.velocityIterations = i2095[5]
  i2094.velocityThreshold = i2095[6]
  i2094.maxLinearCorrection = i2095[7]
  i2094.maxAngularCorrection = i2095[8]
  i2094.maxTranslationSpeed = i2095[9]
  i2094.maxRotationSpeed = i2095[10]
  i2094.baumgarteScale = i2095[11]
  i2094.baumgarteTOIScale = i2095[12]
  i2094.timeToSleep = i2095[13]
  i2094.linearSleepTolerance = i2095[14]
  i2094.angularSleepTolerance = i2095[15]
  i2094.defaultContactOffset = i2095[16]
  i2094.autoSimulation = !!i2095[17]
  i2094.queriesHitTriggers = !!i2095[18]
  i2094.queriesStartInColliders = !!i2095[19]
  i2094.callbacksOnDisable = !!i2095[20]
  i2094.reuseCollisionCallbacks = !!i2095[21]
  i2094.autoSyncTransforms = !!i2095[22]
  var i2097 = i2095[23]
  var i2096 = []
  for(var i = 0; i < i2097.length; i += 1) {
    i2096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i2097[i + 0]) );
  }
  i2094.collisionMatrix = i2096
  return i2094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i2100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i2101 = data
  i2100.enabled = !!i2101[0]
  i2100.layerId = i2101[1]
  i2100.otherLayerId = i2101[2]
  return i2100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i2102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i2103 = data
  var i2105 = i2103[0]
  var i2104 = []
  for(var i = 0; i < i2105.length; i += 1) {
    i2104.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i2105[i + 0]) );
  }
  i2102.qualityLevels = i2104
  var i2107 = i2103[1]
  var i2106 = []
  for(var i = 0; i < i2107.length; i += 1) {
    i2106.push( i2107[i + 0] );
  }
  i2102.names = i2106
  i2102.shadows = i2103[2]
  i2102.anisotropicFiltering = i2103[3]
  i2102.antiAliasing = i2103[4]
  i2102.lodBias = i2103[5]
  i2102.shadowCascades = i2103[6]
  i2102.shadowDistance = i2103[7]
  i2102.shadowmaskMode = i2103[8]
  i2102.shadowProjection = i2103[9]
  i2102.shadowResolution = i2103[10]
  i2102.softParticles = !!i2103[11]
  i2102.softVegetation = !!i2103[12]
  i2102.activeColorSpace = i2103[13]
  i2102.desiredColorSpace = i2103[14]
  i2102.masterTextureLimit = i2103[15]
  i2102.maxQueuedFrames = i2103[16]
  i2102.particleRaycastBudget = i2103[17]
  i2102.pixelLightCount = i2103[18]
  i2102.realtimeReflectionProbes = !!i2103[19]
  i2102.shadowCascade2Split = i2103[20]
  i2102.shadowCascade4Split = new pc.Vec3( i2103[21], i2103[22], i2103[23] )
  i2102.streamingMipmapsActive = !!i2103[24]
  i2102.vSyncCount = i2103[25]
  i2102.asyncUploadBufferSize = i2103[26]
  i2102.asyncUploadTimeSlice = i2103[27]
  i2102.billboardsFaceCameraPosition = !!i2103[28]
  i2102.shadowNearPlaneOffset = i2103[29]
  i2102.streamingMipmapsMemoryBudget = i2103[30]
  i2102.maximumLODLevel = i2103[31]
  i2102.streamingMipmapsAddAllCameras = !!i2103[32]
  i2102.streamingMipmapsMaxLevelReduction = i2103[33]
  i2102.streamingMipmapsRenderersPerFrame = i2103[34]
  i2102.resolutionScalingFixedDPIFactor = i2103[35]
  i2102.streamingMipmapsMaxFileIORequests = i2103[36]
  i2102.currentQualityLevel = i2103[37]
  return i2102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i2112 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i2113 = data
  i2112.mode = i2113[0]
  i2112.parameter = i2113[1]
  i2112.threshold = i2113[2]
  return i2112
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i2114 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i2115 = data
  i2114.xPlacement = i2115[0]
  i2114.yPlacement = i2115[1]
  i2114.xAdvance = i2115[2]
  i2114.yAdvance = i2115[3]
  return i2114
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i2116 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i2117 = data
  i2116.m_GlyphIndex = i2117[0]
  i2116.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i2117[1], i2116.m_GlyphValueRecord)
  return i2116
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i2118 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i2119 = data
  i2118.m_XPlacement = i2119[0]
  i2118.m_YPlacement = i2119[1]
  i2118.m_XAdvance = i2119[2]
  i2118.m_YAdvance = i2119[3]
  return i2118
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23,"commandBufferCount":24,"cameraType":25},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"enabled":0,"sharedMaterial":1,"sharedMaterials":3,"receiveShadows":4,"shadowCastingMode":5,"sortingLayerID":6,"sortingOrder":7,"lightmapIndex":8,"lightmapSceneIndex":9,"lightmapScaleOffset":10,"lightProbeUsage":14,"reflectionProbeUsage":15,"color":16,"sprite":20,"flipX":22,"flipY":23,"drawMode":24,"size":25,"tileMode":27,"adaptiveModeThreshold":28,"maskInteraction":29,"spriteSortPoint":30},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"enabled":0,"planeDistance":1,"referencePixelsPerUnit":2,"isFallbackOverlay":3,"renderMode":4,"renderOrder":5,"sortingLayerName":6,"sortingOrder":7,"scaleFactor":8,"worldCamera":9,"overrideSorting":11,"pixelPerfect":12,"targetDisplay":13,"overridePixelPerfect":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"compiled":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2}}

Deserializers.requiredComponents = {"49":[50],"51":[50],"52":[50],"53":[50],"54":[50],"55":[50],"56":[57],"58":[8],"59":[60],"61":[60],"62":[60],"63":[60],"64":[60],"65":[60],"66":[60],"67":[68],"69":[68],"70":[68],"71":[68],"72":[68],"73":[68],"74":[68],"75":[68],"76":[68],"77":[68],"78":[68],"79":[68],"80":[68],"81":[8],"82":[83],"84":[85],"86":[85],"17":[1],"11":[8],"87":[60],"88":[12],"89":[1],"90":[1],"19":[17],"4":[2,1],"91":[1],"18":[17],"92":[1],"93":[1],"94":[1],"95":[1],"96":[1],"97":[1],"98":[1],"99":[1],"100":[1],"101":[2,1],"102":[1],"103":[1],"104":[1],"31":[1],"105":[2,1],"106":[1],"107":[28],"108":[28],"29":[28],"109":[28],"110":[8],"111":[8],"112":[113],"114":[8],"115":[1],"116":[83,1],"16":[1,2],"117":[1],"118":[2,1],"119":[83],"120":[2,1],"121":[1]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.RectTransform","UnityEngine.CanvasRenderer","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","CameraAspectFitter","UnityEngine.SpriteRenderer","UnityEngine.Material","GameManager","UnityEngine.GameObject","TMPro.TextMeshProUGUI","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","CanvasGroupAnimator","UnityEngine.CanvasGroup","PromtPopUp","TMPro.TMP_FontAsset","PNGSequenceUIAnimator","UnityEngine.UI.Button","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","PNGSequenceUIAnimatorGO","UnityEngine.UI.Slider","SliderGrower","EnableClick","DraggableImage","PromtPopUp1","GridManager","TaskManager","AudioManager","AudioLibrary","StartClickHandler","ButtonPulse","UnityEngine.Font","UnityEngine.AudioClip","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","Bullet","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","UnityEngine.U2D.PixelPerfectCamera","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text"]

Deserializers.unityVersion = "2022.3.61f1";

Deserializers.productName = "core2d";

Deserializers.lunaInitializationTime = "08/01/2025 10:01:24";

Deserializers.lunaDaysRunning = "2.9";

Deserializers.lunaVersion = "6.3.0";

Deserializers.lunaSHA = "7c1090235e749b60367a931fd9d8e53ca14842b9";

Deserializers.creativeName = "KitchenMasters_Rocket";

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

Deserializers.buildID = "0340c42d-4893-4817-a0e6-5ee6d7849f82";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

