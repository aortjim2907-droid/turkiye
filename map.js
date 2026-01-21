function initMap() {
    var turquia = { lat: 38.9637, lng: 35.2433 };
    var snazzyStyle = [
        { "featureType": "administrative", "elementType": "labels.text.fill", "stylers": [{ "color": "#444444" }] },
        { "featureType": "landscape", "elementType": "all", "stylers": [{ "color": "#f2f2f2" }] },
        { "featureType": "poi", "elementType": "all", "stylers": [{ "visibility": "off" }] },
        { "featureType": "road", "elementType": "all", "stylers": [{ "saturation": -100 }, { "lightness": 45 }] },
        { "featureType": "road.highway", "elementType": "all", "stylers": [{ "visibility": "simplified" }] },
        { "featureType": "road.arterial", "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
        { "featureType": "transit", "elementType": "all", "stylers": [{ "visibility": "off" }] },
        { "featureType": "transit.station.bus", "elementType": "all", "stylers": [{ "visibility": "on" }] },
        { "featureType": "transit.station.rail", "elementType": "all", "stylers": [{ "visibility": "on" }] },
        { "featureType": "transit.station.rail", "elementType": "geometry", "stylers": [{ "visibility": "on" }] },
        { "featureType": "water", "elementType": "all", "stylers": [{ "color": "#46bcec" }, { "visibility": "on" }] }
    ];

    var map = new google.maps.Map(document.getElementById('map'), {
        zoom: 6, // Bajé el zoom a 6 para que se vean mejor todos los puntos
        center: turquia,
        styles: snazzyStyle,
        disableDefaultUI: true,
        scrollwheel: false
    });


    // 1. Estambul
    new google.maps.Marker({
        position: { lat: 41.0082, lng: 28.9784 },
        map: map,
        title: 'National Tourism Agency - Estambul'
    });

    // 2. Capadocia
    new google.maps.Marker({
        position: { lat: 38.6431, lng: 34.8303 },
        map: map,
        title: 'Capadocia - Vuelos en Globo'
    });

    // 3. Éfeso (Esmirna)
    new google.maps.Marker({
        position: { lat: 37.9411, lng: 27.3419 },
        map: map,
        title: 'Éfeso - Ruinas Históricas'
    });

    // 4. Pamukkale
    new google.maps.Marker({
        position: { lat: 37.9237, lng: 29.1177 },
        map: map,
        title: 'Pamukkale - Castillos de Algodón'
    });
}