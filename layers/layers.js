var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Concesin_1 = new ol.format.GeoJSON();
var features_Concesin_1 = format_Concesin_1.readFeatures(json_Concesin_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Concesin_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Concesin_1.addFeatures(features_Concesin_1);
var lyr_Concesin_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Concesin_1, 
                style: style_Concesin_1,
                popuplayertitle: 'Concesión',
                interactive: false,
                title: '<img src="styles/legend/Concesin_1.png" /> Concesión'
            });
var format_SE1004LUNAHUAN_2 = new ol.format.GeoJSON();
var features_SE1004LUNAHUAN_2 = format_SE1004LUNAHUAN_2.readFeatures(json_SE1004LUNAHUAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE1004LUNAHUAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE1004LUNAHUAN_2.addFeatures(features_SE1004LUNAHUAN_2);
var lyr_SE1004LUNAHUAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE1004LUNAHUAN_2, 
                style: style_SE1004LUNAHUAN_2,
                popuplayertitle: 'SE1004 - LUNAHUANÁ',
                interactive: false,
                title: '<img src="styles/legend/SE1004LUNAHUAN_2.png" /> SE1004 - LUNAHUANÁ'
            });
var format_SE1003CAETE_3 = new ol.format.GeoJSON();
var features_SE1003CAETE_3 = format_SE1003CAETE_3.readFeatures(json_SE1003CAETE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE1003CAETE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE1003CAETE_3.addFeatures(features_SE1003CAETE_3);
var lyr_SE1003CAETE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE1003CAETE_3, 
                style: style_SE1003CAETE_3,
                popuplayertitle: 'SE1003 - CAÑETE',
                interactive: false,
                title: '<img src="styles/legend/SE1003CAETE_3.png" /> SE1003 - CAÑETE'
            });
var format_SE0133LIMA_4 = new ol.format.GeoJSON();
var features_SE0133LIMA_4 = format_SE0133LIMA_4.readFeatures(json_SE0133LIMA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE0133LIMA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE0133LIMA_4.addFeatures(features_SE0133LIMA_4);
var lyr_SE0133LIMA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE0133LIMA_4, 
                style: style_SE0133LIMA_4,
                popuplayertitle: 'SE0133 - LIMA',
                interactive: false,
                title: '<img src="styles/legend/SE0133LIMA_4.png" /> SE0133 - LIMA'
            });
var format_SE1004LUNAHUAN_5 = new ol.format.GeoJSON();
var features_SE1004LUNAHUAN_5 = format_SE1004LUNAHUAN_5.readFeatures(json_SE1004LUNAHUAN_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE1004LUNAHUAN_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE1004LUNAHUAN_5.addFeatures(features_SE1004LUNAHUAN_5);
var lyr_SE1004LUNAHUAN_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE1004LUNAHUAN_5, 
                style: style_SE1004LUNAHUAN_5,
                popuplayertitle: 'SE1004 - LUNAHUANÁ',
                interactive: false,
                title: '<img src="styles/legend/SE1004LUNAHUAN_5.png" /> SE1004 - LUNAHUANÁ'
            });
var format_SE1003CAETE_6 = new ol.format.GeoJSON();
var features_SE1003CAETE_6 = format_SE1003CAETE_6.readFeatures(json_SE1003CAETE_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE1003CAETE_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE1003CAETE_6.addFeatures(features_SE1003CAETE_6);
var lyr_SE1003CAETE_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE1003CAETE_6, 
                style: style_SE1003CAETE_6,
                popuplayertitle: 'SE1003 - CAÑETE',
                interactive: false,
                title: '<img src="styles/legend/SE1003CAETE_6.png" /> SE1003 - CAÑETE'
            });
var format_SE0133LIMA_7 = new ol.format.GeoJSON();
var features_SE0133LIMA_7 = format_SE0133LIMA_7.readFeatures(json_SE0133LIMA_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SE0133LIMA_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SE0133LIMA_7.addFeatures(features_SE0133LIMA_7);
var lyr_SE0133LIMA_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SE0133LIMA_7, 
                style: style_SE0133LIMA_7,
                popuplayertitle: 'SE0133 -LIMA',
                interactive: false,
                title: '<img src="styles/legend/SE0133LIMA_7.png" /> SE0133 -LIMA'
            });
var group_LuminariasenParques = new ol.layer.Group({
                                layers: [lyr_SE1004LUNAHUAN_5,lyr_SE1003CAETE_6,lyr_SE0133LIMA_7,],
                                fold: 'open',
                                title: 'Luminarias en Parques'});
var group_Capa = new ol.layer.Group({
                                layers: [lyr_SE1004LUNAHUAN_2,lyr_SE1003CAETE_3,lyr_SE0133LIMA_4,],
                                fold: 'open',
                                title: 'Capa'});

lyr_GoogleSatellite_0.setVisible(true);lyr_Concesin_1.setVisible(true);lyr_SE1004LUNAHUAN_2.setVisible(true);lyr_SE1003CAETE_3.setVisible(true);lyr_SE0133LIMA_4.setVisible(true);lyr_SE1004LUNAHUAN_5.setVisible(true);lyr_SE1003CAETE_6.setVisible(true);lyr_SE0133LIMA_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Concesin_1,group_Capa,group_LuminariasenParques];
lyr_Concesin_1.set('fieldAliases', {'Name': 'Name', });
lyr_SE1004LUNAHUAN_2.set('fieldAliases', {'Area_m2': 'Area_m2', 'Consolidad': 'Consolidad', 'Consolid_1': 'Consolid_1', 'Consolid_2': 'Consolid_2', 'Consolid_3': 'Consolid_3', 'Consolid_4': 'Consolid_4', 'conc': 'conc', 'layer': 'layer', });
lyr_SE1003CAETE_3.set('fieldAliases', {'Area_m2': 'Area_m2', 'Consolidad': 'Consolidad', 'Consolid_1': 'Consolid_1', 'Consolid_2': 'Consolid_2', 'Consolid_3': 'Consolid_3', 'Consolid_4': 'Consolid_4', 'conc': 'conc', 'layer': 'layer', });
lyr_SE0133LIMA_4.set('fieldAliases', {'Area_m2': 'Area_m2', 'Consolidad': 'Consolidad', 'Consolid_1': 'Consolid_1', 'Consolid_2': 'Consolid_2', 'Consolid_3': 'Consolid_3', 'Consolid_4': 'Consolid_4', 'conc': 'conc', 'layer': 'layer', });
lyr_SE1004LUNAHUAN_5.set('fieldAliases', {'Idnum': 'Idnum', 'id': 'id', 'orientacio': 'orientacio', 'cod_lamp': 'cod_lamp', 'cod_lumi': 'cod_lumi', 'cod_past': 'cod_past', 'fecha_lamp': 'fecha_lamp', 'fecha_lumi': 'fecha_lumi', 'fecha_past': 'fecha_past', 'h_mont': 'h_mont', 'Propietari': 'Propietari', 'Fecha_post': 'Fecha_post', 'Función P': 'Función P', 'Uso Princi': 'Uso Princi', 'Tipo de Po': 'Tipo de Po', 'Lamparas T': 'Lamparas T', 'Lamparas_1': 'Lamparas_1', 'Lamparas_2': 'Lamparas_2', 'Lamparas_3': 'Lamparas_3', 'Lamparas_4': 'Lamparas_4', });
lyr_SE1003CAETE_6.set('fieldAliases', {'Idnum': 'Idnum', 'id': 'id', 'orientacio': 'orientacio', 'cod_lamp': 'cod_lamp', 'cod_lumi': 'cod_lumi', 'cod_past': 'cod_past', 'fecha_lamp': 'fecha_lamp', 'fecha_lumi': 'fecha_lumi', 'fecha_past': 'fecha_past', 'h_mont': 'h_mont', 'Propietari': 'Propietari', 'Fecha_post': 'Fecha_post', 'Función P': 'Función P', 'Uso Princi': 'Uso Princi', 'Tipo de Po': 'Tipo de Po', 'Lamparas T': 'Lamparas T', 'Lamparas_1': 'Lamparas_1', 'Lamparas_2': 'Lamparas_2', 'Lamparas_3': 'Lamparas_3', 'Lamparas_4': 'Lamparas_4', });
lyr_SE0133LIMA_7.set('fieldAliases', {'Idnum': 'Idnum', 'id': 'id', 'orientacio': 'orientacio', 'cod_lamp': 'cod_lamp', 'cod_lumi': 'cod_lumi', 'cod_past': 'cod_past', 'fecha_lamp': 'fecha_lamp', 'fecha_lumi': 'fecha_lumi', 'fecha_past': 'fecha_past', 'h_mont': 'h_mont', 'Propietari': 'Propietari', 'Fecha_post': 'Fecha_post', 'Función P': 'Función P', 'Uso Princi': 'Uso Princi', 'Tipo de Po': 'Tipo de Po', 'Lamparas T': 'Lamparas T', 'Lamparas_1': 'Lamparas_1', 'Lamparas_2': 'Lamparas_2', 'Lamparas_3': 'Lamparas_3', 'Lamparas_4': 'Lamparas_4', });
lyr_Concesin_1.set('fieldImages', {'Name': 'TextEdit', });
lyr_SE1004LUNAHUAN_2.set('fieldImages', {'Area_m2': 'TextEdit', 'Consolidad': 'TextEdit', 'Consolid_1': 'TextEdit', 'Consolid_2': 'TextEdit', 'Consolid_3': 'TextEdit', 'Consolid_4': 'TextEdit', 'conc': 'TextEdit', 'layer': 'TextEdit', });
lyr_SE1003CAETE_3.set('fieldImages', {'Area_m2': 'TextEdit', 'Consolidad': 'TextEdit', 'Consolid_1': 'TextEdit', 'Consolid_2': 'TextEdit', 'Consolid_3': 'TextEdit', 'Consolid_4': 'TextEdit', 'conc': 'TextEdit', 'layer': 'TextEdit', });
lyr_SE0133LIMA_4.set('fieldImages', {'Area_m2': 'TextEdit', 'Consolidad': 'TextEdit', 'Consolid_1': 'TextEdit', 'Consolid_2': 'TextEdit', 'Consolid_3': 'TextEdit', 'Consolid_4': 'TextEdit', 'conc': 'TextEdit', 'layer': 'TextEdit', });
lyr_SE1004LUNAHUAN_5.set('fieldImages', {'Idnum': 'TextEdit', 'id': 'TextEdit', 'orientacio': 'TextEdit', 'cod_lamp': 'TextEdit', 'cod_lumi': 'TextEdit', 'cod_past': 'TextEdit', 'fecha_lamp': 'TextEdit', 'fecha_lumi': 'TextEdit', 'fecha_past': 'TextEdit', 'h_mont': 'TextEdit', 'Propietari': 'TextEdit', 'Fecha_post': 'DateTime', 'Función P': 'TextEdit', 'Uso Princi': 'TextEdit', 'Tipo de Po': 'TextEdit', 'Lamparas T': 'TextEdit', 'Lamparas_1': 'TextEdit', 'Lamparas_2': 'TextEdit', 'Lamparas_3': 'TextEdit', 'Lamparas_4': 'TextEdit', });
lyr_SE1003CAETE_6.set('fieldImages', {'Idnum': 'TextEdit', 'id': 'TextEdit', 'orientacio': 'TextEdit', 'cod_lamp': 'TextEdit', 'cod_lumi': 'TextEdit', 'cod_past': 'TextEdit', 'fecha_lamp': 'TextEdit', 'fecha_lumi': 'TextEdit', 'fecha_past': 'TextEdit', 'h_mont': 'TextEdit', 'Propietari': 'TextEdit', 'Fecha_post': 'DateTime', 'Función P': 'TextEdit', 'Uso Princi': 'TextEdit', 'Tipo de Po': 'TextEdit', 'Lamparas T': 'TextEdit', 'Lamparas_1': 'TextEdit', 'Lamparas_2': 'TextEdit', 'Lamparas_3': 'TextEdit', 'Lamparas_4': 'TextEdit', });
lyr_SE0133LIMA_7.set('fieldImages', {'Idnum': 'TextEdit', 'id': 'TextEdit', 'orientacio': 'TextEdit', 'cod_lamp': 'TextEdit', 'cod_lumi': 'TextEdit', 'cod_past': 'TextEdit', 'fecha_lamp': 'TextEdit', 'fecha_lumi': 'TextEdit', 'fecha_past': 'TextEdit', 'h_mont': 'TextEdit', 'Propietari': 'TextEdit', 'Fecha_post': 'DateTime', 'Función P': 'TextEdit', 'Uso Princi': 'TextEdit', 'Tipo de Po': 'TextEdit', 'Lamparas T': 'TextEdit', 'Lamparas_1': 'TextEdit', 'Lamparas_2': 'TextEdit', 'Lamparas_3': 'TextEdit', 'Lamparas_4': 'TextEdit', });
lyr_Concesin_1.set('fieldLabels', {'Name': 'inline label - always visible', });
lyr_SE1004LUNAHUAN_2.set('fieldLabels', {'Area_m2': 'no label', 'Consolidad': 'no label', 'Consolid_1': 'no label', 'Consolid_2': 'no label', 'Consolid_3': 'no label', 'Consolid_4': 'no label', 'conc': 'no label', 'layer': 'no label', });
lyr_SE1003CAETE_3.set('fieldLabels', {'Area_m2': 'no label', 'Consolidad': 'no label', 'Consolid_1': 'no label', 'Consolid_2': 'no label', 'Consolid_3': 'no label', 'Consolid_4': 'no label', 'conc': 'no label', 'layer': 'no label', });
lyr_SE0133LIMA_4.set('fieldLabels', {'Area_m2': 'no label', 'Consolidad': 'no label', 'Consolid_1': 'no label', 'Consolid_2': 'no label', 'Consolid_3': 'no label', 'Consolid_4': 'no label', 'conc': 'no label', 'layer': 'no label', });
lyr_SE1004LUNAHUAN_5.set('fieldLabels', {'Idnum': 'no label', 'id': 'no label', 'orientacio': 'no label', 'cod_lamp': 'no label', 'cod_lumi': 'no label', 'cod_past': 'no label', 'fecha_lamp': 'no label', 'fecha_lumi': 'no label', 'fecha_past': 'no label', 'h_mont': 'no label', 'Propietari': 'no label', 'Fecha_post': 'no label', 'Función P': 'no label', 'Uso Princi': 'no label', 'Tipo de Po': 'no label', 'Lamparas T': 'no label', 'Lamparas_1': 'no label', 'Lamparas_2': 'no label', 'Lamparas_3': 'no label', 'Lamparas_4': 'no label', });
lyr_SE1003CAETE_6.set('fieldLabels', {'Idnum': 'no label', 'id': 'no label', 'orientacio': 'no label', 'cod_lamp': 'no label', 'cod_lumi': 'no label', 'cod_past': 'no label', 'fecha_lamp': 'no label', 'fecha_lumi': 'no label', 'fecha_past': 'no label', 'h_mont': 'no label', 'Propietari': 'no label', 'Fecha_post': 'no label', 'Función P': 'no label', 'Uso Princi': 'no label', 'Tipo de Po': 'no label', 'Lamparas T': 'no label', 'Lamparas_1': 'no label', 'Lamparas_2': 'no label', 'Lamparas_3': 'no label', 'Lamparas_4': 'no label', });
lyr_SE0133LIMA_7.set('fieldLabels', {'Idnum': 'no label', 'id': 'no label', 'orientacio': 'no label', 'cod_lamp': 'no label', 'cod_lumi': 'no label', 'cod_past': 'no label', 'fecha_lamp': 'no label', 'fecha_lumi': 'no label', 'fecha_past': 'no label', 'h_mont': 'no label', 'Propietari': 'no label', 'Fecha_post': 'no label', 'Función P': 'no label', 'Uso Princi': 'no label', 'Tipo de Po': 'no label', 'Lamparas T': 'no label', 'Lamparas_1': 'no label', 'Lamparas_2': 'no label', 'Lamparas_3': 'no label', 'Lamparas_4': 'no label', });
lyr_SE0133LIMA_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});