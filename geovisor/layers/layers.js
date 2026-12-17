var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_Tramo3fragmentosde4fotosAJUSTADOAGOOGLENOVALIDADO_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 3 · fragmentos de 4 fotos · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo3fragmentosde4fotosAJUSTADOAGOOGLENOVALIDADO_1.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8576983.375214, -1347760.679519, -8576976.051247, -1347756.561158]
        })
    });
var lyr_Tramo3bloquede14fotosAJUSTADOAGOOGLENOVALIDADO_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 3 · bloque de 14 fotos · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo3bloquede14fotosAJUSTADOAGOOGLENOVALIDADO_2.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8576981.872537, -1347776.273179, -8576971.354466, -1347760.728637]
        })
    });
var lyr_Tramo3bloqueprincipalAJUSTADOAGOOGLENOVALIDADO_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 3 · bloque principal · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo3bloqueprincipalAJUSTADOAGOOGLENOVALIDADO_3.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8577002.901183, -1347754.976251, -8576977.735233, -1347699.602982]
        })
    });
var lyr_Tramo2interseccinAJUSTADOAGOOGLENOVALIDADO_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 2 · intersección · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo2interseccinAJUSTADOAGOOGLENOVALIDADO_4.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8576989.798420, -1348240.306276, -8576947.004949, -1348216.253552]
        })
    });
var lyr_Tramo2sectorprincipalAJUSTADOAGOOGLENOVALIDADO_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 2 · sector principal · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo2sectorprincipalAJUSTADOAGOOGLENOVALIDADO_5.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8576993.380618, -1348205.400483, -8576969.144223, -1348106.902406]
        })
    });
var lyr_Tramo1AJUSTADOAGOOGLENOVALIDADO_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Tramo 1 · AJUSTADO A GOOGLE · NO VALIDADO<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Tramo1AJUSTADOAGOOGLENOVALIDADO_6.webp",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8576999.043998, -1348107.069417, -8576977.565458, -1347996.280621]
        })
    });
var group_01Tramo1REVISIN = new ol.layer.Group({
                                layers: [lyr_Tramo1AJUSTADOAGOOGLENOVALIDADO_6,],
                                fold: 'open',
                                title: '01 · Tramo 1 · REVISIÓN'});
var group_02Tramo2REVISIN = new ol.layer.Group({
                                layers: [lyr_Tramo2interseccinAJUSTADOAGOOGLENOVALIDADO_4,lyr_Tramo2sectorprincipalAJUSTADOAGOOGLENOVALIDADO_5,],
                                fold: 'open',
                                title: '02 · Tramo 2 · REVISIÓN'});
var group_03Tramo3BLOQUESSEPARADOS = new ol.layer.Group({
                                layers: [lyr_Tramo3bloquede14fotosAJUSTADOAGOOGLENOVALIDADO_2,lyr_Tramo3bloqueprincipalAJUSTADOAGOOGLENOVALIDADO_3,],
                                fold: 'open',
                                title: '03 · Tramo 3 · BLOQUES SEPARADOS'});
var group_91FragmentosdeT03APAGADOS = new ol.layer.Group({
                                layers: [lyr_Tramo3fragmentosde4fotosAJUSTADOAGOOGLENOVALIDADO_1,],
                                fold: 'open',
                                title: '91 · Fragmentos de T03 · APAGADOS'});
var group_90PilotohistricoAPAGADO = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '90 · Piloto histórico · APAGADO'});
var group_80CandidatosdelmodeloAPAGADOS = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '80 · Candidatos del modelo · APAGADOS'});

lyr_GoogleSatellite_0.setVisible(true);lyr_Tramo3fragmentosde4fotosAJUSTADOAGOOGLENOVALIDADO_1.setVisible(false);lyr_Tramo3bloquede14fotosAJUSTADOAGOOGLENOVALIDADO_2.setVisible(true);lyr_Tramo3bloqueprincipalAJUSTADOAGOOGLENOVALIDADO_3.setVisible(true);lyr_Tramo2interseccinAJUSTADOAGOOGLENOVALIDADO_4.setVisible(true);lyr_Tramo2sectorprincipalAJUSTADOAGOOGLENOVALIDADO_5.setVisible(true);lyr_Tramo1AJUSTADOAGOOGLENOVALIDADO_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,group_91FragmentosdeT03APAGADOS,group_03Tramo3BLOQUESSEPARADOS,group_02Tramo2REVISIN,group_01Tramo1REVISIN];
