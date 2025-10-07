var wms_layers = [];


        var lyr_GoogleSateliteJembatanPrambananBogem_0 = new ol.layer.Tile({
            'title': 'Google Satelite Jembatan Prambanan, Bogem',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JembatanPrambananBogemTamantirtoKalasan_1 = new ol.format.GeoJSON();
var features_JembatanPrambananBogemTamantirtoKalasan_1 = format_JembatanPrambananBogemTamantirtoKalasan_1.readFeatures(json_JembatanPrambananBogemTamantirtoKalasan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JembatanPrambananBogemTamantirtoKalasan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JembatanPrambananBogemTamantirtoKalasan_1.addFeatures(features_JembatanPrambananBogemTamantirtoKalasan_1);
var lyr_JembatanPrambananBogemTamantirtoKalasan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JembatanPrambananBogemTamantirtoKalasan_1, 
                style: style_JembatanPrambananBogemTamantirtoKalasan_1,
                popuplayertitle: 'Jembatan Prambanan, Bogem, Tamantirto, Kalasan',
                interactive: true,
                title: '<img src="styles/legend/JembatanPrambananBogemTamantirtoKalasan_1.png" /> Jembatan Prambanan, Bogem, Tamantirto, Kalasan'
            });

lyr_GoogleSateliteJembatanPrambananBogem_0.setVisible(true);lyr_JembatanPrambananBogemTamantirtoKalasan_1.setVisible(true);
var layersList = [lyr_GoogleSateliteJembatanPrambananBogem_0,lyr_JembatanPrambananBogemTamantirtoKalasan_1];
lyr_JembatanPrambananBogemTamantirtoKalasan_1.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Dim & Ben': 'Dim & Ben', 'S.BangAtas': 'S.BangAtas', 'Lt. Kend': 'Lt. Kend', 'S. BangBwh': 'S. BangBwh', 'Foto 1': 'Foto 1', 'Foto 2': 'Foto 2', 'Foto 3': 'Foto 3', 'Foto 4': 'Foto 4', 'Foto 5': 'Foto 5', 'Kondisi': 'Kondisi', });
lyr_JembatanPrambananBogemTamantirtoKalasan_1.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Dim & Ben': 'TextEdit', 'S.BangAtas': 'TextEdit', 'Lt. Kend': 'TextEdit', 'S. BangBwh': 'TextEdit', 'Foto 1': 'ExternalResource', 'Foto 2': 'ExternalResource', 'Foto 3': 'ExternalResource', 'Foto 4': 'ExternalResource', 'Foto 5': 'ExternalResource', 'Kondisi': 'TextEdit', });
lyr_JembatanPrambananBogemTamantirtoKalasan_1.set('fieldLabels', {'Nama': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Dim & Ben': 'inline label - always visible', 'S.BangAtas': 'inline label - always visible', 'Lt. Kend': 'inline label - always visible', 'S. BangBwh': 'inline label - always visible', 'Foto 1': 'inline label - always visible', 'Foto 2': 'inline label - always visible', 'Foto 3': 'inline label - always visible', 'Foto 4': 'inline label - always visible', 'Foto 5': 'inline label - always visible', 'Kondisi': 'inline label - always visible', });
lyr_JembatanPrambananBogemTamantirtoKalasan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});