var wms_layers = [];

var format_CurahHujan_0 = new ol.format.GeoJSON();
var features_CurahHujan_0 = format_CurahHujan_0.readFeatures(json_CurahHujan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CurahHujan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CurahHujan_0.addFeatures(features_CurahHujan_0);
var lyr_CurahHujan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CurahHujan_0, 
                style: style_CurahHujan_0,
                popuplayertitle: 'Curah Hujan',
                interactive: true,
                title: '<img src="styles/legend/CurahHujan_0.png" /> Curah Hujan'
            });

lyr_CurahHujan_0.setVisible(true);
var layersList = [lyr_CurahHujan_0];
lyr_CurahHujan_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'CH': 'CH', 'Kelas': 'Kelas', 'Skor_CH': 'Skor_CH', });
lyr_CurahHujan_0.set('fieldImages', {'OBJECTID': '', 'gridcode': '', 'Shape_Leng': '', 'Shape_Area': '', 'CH': '', 'Kelas': '', 'Skor_CH': '', });
lyr_CurahHujan_0.set('fieldLabels', {'OBJECTID': 'inline label - visible with data', 'gridcode': 'inline label - visible with data', 'Shape_Leng': 'inline label - visible with data', 'Shape_Area': 'inline label - visible with data', 'CH': 'inline label - visible with data', 'Kelas': 'inline label - visible with data', 'Skor_CH': 'inline label - visible with data', });
lyr_CurahHujan_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});