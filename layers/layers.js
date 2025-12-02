var wms_layers = [];

var format_export_0 = new ol.format.GeoJSON();
var features_export_0 = format_export_0.readFeatures(json_export_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_export_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_export_0.addFeatures(features_export_0);
var lyr_export_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_export_0, 
                style: style_export_0,
                popuplayertitle: 'export',
                interactive: true,
    title: 'export<br />\
    <img src="styles/legend/export_0_0.png" /> 2,09 - 2,34<br />\
    <img src="styles/legend/export_0_1.png" /> 2,34 - 3,16<br />\
    <img src="styles/legend/export_0_2.png" /> 3,16 - 4,89<br />\
    <img src="styles/legend/export_0_3.png" /> 4,89 - 5,92<br />\
    <img src="styles/legend/export_0_4.png" /> 5,92 - 8,48<br />\
    <img src="styles/legend/export_0_5.png" /> 8,48 - 11,67<br />\
    <img src="styles/legend/export_0_6.png" /> 11,67 - 13,46<br />\
    <img src="styles/legend/export_0_7.png" /> 13,46 - 18,24<br />\
    <img src="styles/legend/export_0_8.png" /> 18,24 - 22,89<br />\
    <img src="styles/legend/export_0_9.png" /> 22,89 - 52,54<br />\
    <img src="styles/legend/export_0_10.png" /> 52,54 - 667,67<br />\
    <img src="styles/legend/export_0_11.png" /> 667,67 - 2711,9<br />' });

lyr_export_0.setVisible(true);
var layersList = [lyr_export_0];
lyr_export_0.set('fieldAliases', {'id': 'id', '@id': '@id', '@relations': '@relations', 'addr:country': 'addr:country', 'addr:district': 'addr:district', 'addr:region': 'addr:region', 'admin_level': 'admin_level', 'alt_name': 'alt_name', 'boundary': 'boundary', 'name': 'name', 'name:ca': 'name:ca', 'name:de': 'name:de', 'name:en': 'name:en', 'name:lt': 'name:lt', 'name:pl': 'name:pl', 'name:ru': 'name:ru', 'name:uk': 'name:uk', 'official_status': 'official_status', 'oktmo:user': 'oktmo:user', 'old_name': 'old_name', 'type': 'type', 'wikidata': 'wikidata', 'wikipedia': 'wikipedia', 'density': 'density', 'people': 'people', 'area': 'area', });
lyr_export_0.set('fieldImages', {'id': 'TextEdit', '@id': 'TextEdit', '@relations': 'KeyValue', 'addr:country': 'TextEdit', 'addr:district': 'TextEdit', 'addr:region': 'TextEdit', 'admin_level': 'TextEdit', 'alt_name': 'TextEdit', 'boundary': 'TextEdit', 'name': 'TextEdit', 'name:ca': 'TextEdit', 'name:de': 'TextEdit', 'name:en': 'TextEdit', 'name:lt': 'TextEdit', 'name:pl': 'TextEdit', 'name:ru': 'TextEdit', 'name:uk': 'TextEdit', 'official_status': 'TextEdit', 'oktmo:user': 'TextEdit', 'old_name': 'TextEdit', 'type': 'TextEdit', 'wikidata': 'TextEdit', 'wikipedia': 'TextEdit', 'density': 'TextEdit', 'people': 'TextEdit', 'area': 'TextEdit', });
lyr_export_0.set('fieldLabels', {'id': 'no label', '@id': 'no label', '@relations': 'no label', 'addr:country': 'no label', 'addr:district': 'no label', 'addr:region': 'no label', 'admin_level': 'no label', 'alt_name': 'no label', 'boundary': 'no label', 'name': 'inline label - always visible', 'name:ca': 'no label', 'name:de': 'no label', 'name:en': 'no label', 'name:lt': 'no label', 'name:pl': 'no label', 'name:ru': 'no label', 'name:uk': 'no label', 'official_status': 'no label', 'oktmo:user': 'no label', 'old_name': 'no label', 'type': 'no label', 'wikidata': 'no label', 'wikipedia': 'no label', 'density': 'inline label - visible with data', 'people': 'inline label - visible with data', 'area': 'inline label - visible with data', });
lyr_export_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});