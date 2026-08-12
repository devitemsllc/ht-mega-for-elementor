// CSS push Device Wise
const devicePush = (value, data) => {
    if (value.desktop) {
        data.desktop.push(value.desktop);
    }
    if (value.laptop) {
        data.laptop.push(value.laptop);
    }
    if (value.tablet) {
        data.tablet.push(value.tablet);
    }
    if (value.mobile) {
        data.mobile.push(value.mobile);
    }
    return data;
};

// Value Calculate
const valueCalculate = ( value, valueCallback, unit ) => {
    let generatevalue = typeof valueCallback === 'function' ? valueCallback( value ) : value + unit;
    return generatevalue;
}

// Generate Device wise CSS
const manageDevice = (value, selector, valueCallback = 'undefined' ) => {
    let data = {};
    if (value && value.desktop && valueCalculate(value.desktop, valueCallback, (value.unit || '') ) !== '' ) {
        data.desktop = selector.replace(new RegExp('{{key}}', "g"), valueCalculate(value.desktop, valueCallback, (value.unit || '') ) );
    }
    if (value && value.laptop && valueCalculate(value.laptop, valueCallback, (value.unit || '') ) !== '' ) {
        data.laptop = selector.replace(new RegExp('{{key}}', "g"), valueCalculate(value.laptop, valueCallback, (value.unit || '') ));
    }
    if (value && value.tablet && valueCalculate(value.tablet, valueCallback, (value.unit || '') ) !== '' ) {
        data.tablet = selector.replace(new RegExp('{{key}}', "g"), valueCalculate(value.tablet, valueCallback, (value.unit || '') ));
    }
    if (value && value.mobile && valueCalculate(value.mobile, valueCallback, (value.unit || '') ) !== '' ) {
        data.mobile = selector.replace(new RegExp('{{key}}', "g"), valueCalculate(value.mobile, valueCallback, (value.unit || '') ));
    }
    return data;
};

// Gradient
export const cssGradient = (value, type) => {
    let gradietValue = value.type == 'linear' ? 'linear-gradient(' + value.direction + 'deg, ' : 'radial-gradient( circle at ' + value.radial + ' , ';
    gradietValue += value.color1 + ' ' + value.start + '%,' + value.color2 + ' ' + value.end + '%)';
    if ( type == 'object' ) {
        return {
            background: gradietValue
        };
    } else {
        gradietValue = 'background:' + gradietValue + (value.clip ? '-webkit-background-clip: text; -webkit-text-fill-color: transparent;' : '');
        return '{' + gradietValue + '}';
    }
}; 

// Box Shadow
export const cssBoxShadow = value => {
    return '{ box-shadow:' + (value.inset || '') + ' ' + value.width.top + 'px ' + value.width.right + 'px ' + value.width.bottom + 'px ' + value.width.left + 'px ' + value.color + '; }';
}; 

// Border
export const cssBorderOnlyNonRes = value => {
    value = Object.assign({}, {
        type: 'solid',
        width: {},
        color: '#f56640'
    }, value);
    return `{border-color: ${value.color ? value.color : '#f56640'}; border-style: ${value.type ? value.type : 'solid'}; border-width: ${cssDimension(value.width)};}`;
};

export const cssBorder = value => {
    
    let data = {
        desktop:[],
        tablet: [],
        mobile: []
    };
    let cssValue = value?.type !== '' ? `{border-color: ${value.color ? value.color : '#f56640'}; border-style: ${value.type ? value.type : 'solid'};}`:'';

    if ( value.width && ( typeof value.width.desktop != 'undefined' || typeof value.width.tablet != 'undefined' || typeof value.width.mobile != 'undefined' ) ) {
        data = devicePush( manageDevice( value.width, 'border-width:{{key}}', cssDimension ), data );
    }else{
        cssValue = ( value?.type !== '' && typeof value?.width != 'undefined' ) ? `{border-color: ${value.color ? value.color : '#f56640'}; border-style: ${value.type ? value.type : 'solid'}; border-width: ${cssDimension(value.width)};}`:'';
    }

    return {
        desktop: data.desktop,
        tablet: data.tablet,
        mobile: data.mobile,
        simple: cssValue
    };
};

// Typography
// const manageDevice = (value, selector) => {
//     let data = {};
//     if (value && value.desktop) {
//         data.desktop = selector.replace(new RegExp('{{key}}', "g"), value.desktop + (value.unit || ''));
//     }
//     if (value && value.laptop) {
//         data.laptop = selector.replace(new RegExp('{{key}}', "g"), value.laptop + (value.unit || ''));
//     }
//     if (value && value.tablet) {
//         data.tablet = selector.replace(new RegExp('{{key}}', "g"), value.tablet + (value.unit || ''));
//     }
//     if (value && value.mobile) {
//         data.mobile = selector.replace(new RegExp('{{key}}', "g"), value.mobile + (value.unit || ''));
//     }
//     return data;
// };
export const cssTypography = value => {
    let fontUrl = '';
    if ( value.family && value.family != 'none' ) {
        if (!['Arial', 'Tahoma', 'Verdana', 'Helvetica', 'Times New Roman', 'Trebuchet MS', 'Georgia'].includes(value.family)) {
            fontUrl = "@import url('https://fonts.googleapis.com/css?family=" + value.family.replace(' ', '+') + ':' + (value.weight || 400) + "');";
        }
    }
    let data = {
        desktop:[],
        laptop: [],
        tablet: [],
        mobile: []
    };
    if ( value.size ) {
        data = devicePush( manageDevice(value.size, 'font-size:{{key}}'), data );
    }
    if (value.height) {
        data = devicePush( manageDevice(value.height, 'line-height:{{key}} !important'), data );
    }
    if (value.spacing) {
        data = devicePush( manageDevice(value.spacing, 'letter-spacing:{{key}}'), data );
    }
    let cssValue = '{' + (value.family && value.family != 'none' ? "font-family:'" + value.family + "'," + (value.type || "sans-serif") + ";" : '') + (value.weight ? 'font-weight:' + value.weight + ';' : '') + (value.color ? 'color:' + value.color + ';' : '') + (value.style ? 'font-style:' + value.style + ';' : '') + (value.transform ? 'text-transform:' + value.transform + ';' : '') + (value.decoration ? 'text-decoration:' + value.decoration + ';' : '') + '}';
    return {
        desktop: data.desktop,
        laptop: data.laptop,
        tablet: data.tablet,
        mobile: data.mobile,
        cssValue,
        fontUrl
    };
}; 
    
// Dimension
export const cssDimension = value => {
    const unit = value.unit ? value.unit : 'px';
    if( value.top != '' || value.right != '' || value.bottom != '' || value.left != '' ){
        return (value.top || 0) + unit + ' ' + (value.right || 0) + unit + ' ' + (value.bottom || 0) + unit + ' ' + (value.left || 0) + unit;
    }else{
        return '';
    }
};
    
// Background
const createBackground = function (type) {
    let image           = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    let imgPosition     = arguments.length > 2 ? arguments[2] : undefined;
    let imgAttachment   = arguments.length > 3 ? arguments[3] : undefined;
    let imgRepeat       = arguments.length > 4 ? arguments[4] : undefined;
    let imgSize         = arguments.length > 5 ? arguments[5] : undefined;
    let DefaultColor    = arguments.length > 6 ? arguments[6] : undefined;
    let bgGradient      = arguments.length > 7 ? arguments[7] : undefined;
    let bgData          = DefaultColor ? 'background-color:' + DefaultColor + ';' : '';
    
    if (type == 'image') {
        bgData += (image.hasOwnProperty('url') ? 'background-image:url(' + image.url + ');' : '') + (imgPosition ? 'background-position:' + imgPosition + ';' : '') + (imgAttachment ? 'background-attachment:' + imgAttachment + ';' : '') + (imgRepeat ? 'background-repeat:' + imgRepeat + ';' : '') + (imgSize ? 'background-size:' + imgSize + ';' : '');
    } else if (type == 'gradient') {
        if (bgGradient && bgGradient.type == 'linear') {
            bgData += 'background-image: linear-gradient(' + bgGradient.direction + 'deg, ' + bgGradient.color1 + ' ' + bgGradient.start + '%,' + bgGradient.color2 + ' ' + bgGradient.stop + '%);';
        } else {
            bgData += 'background-image: radial-gradient( circle at ' + bgGradient.radial + ' , ' + bgGradient.color1 + ' ' + bgGradient.start + '%,' + bgGradient.color2 + ' ' + bgGradient.stop + '%);';
        }
    }
    return bgData;
};
export const cssBackground = value => {
    let background = '{';
    background += createBackground( value.bgType, value.bgImage, value.bgimgPosition, value.bgimgAttachment, value.bgimgRepeat, value.bgimgSize, value.bgDefaultColor, value.bgGradient );
    background += '}';
    
    if (value.bgType == 'video') {
        if (value.bgVideoFallback) {
            if (value.bgVideoFallback.url) {
                background += 'background-image: url(' + value.bgVideoFallback.url + '); background-position: center; background-repeat: no-repeat; background-size: cover;';
            }
        }
    }
    
    if (background != '{}') {
        return background;
    }
    return {};
};
    
// Gradient Color
export const cssGradientColor = value => {
    let data = value.clip ? '-webkit-background-clip: text; -webkit-text-fill-color: transparent;' : '';
    if (value.type == 'color') {
        data += value.color ? 'background-image: none; background-color: ' + value.color + ';' : '';
    } else if (value.type == 'gradient' && value.gradient) {
        if (value.gradient && value.gradient.type == 'linear') {
            data += 'background-image : linear-gradient(' + value.gradient.direction + 'deg, ' + value.gradient.color1 + ' ' + value.gradient.start + '%,' + value.gradient.color2 + ' ' + value.gradient.end + '%);';
        } else {
            data += 'background-image : radial-gradient( circle at ' + value.gradient.radial + ' , ' + value.gradient.color1 + ' ' + value.gradient.start + '%,' + value.gradient.color2 + ' ' + value.gradient.stop + '%);';
        }
    }
    if (value.replace) {
        return data;
    } else {
        return '{' + data + '}';
    }
};

// Background Image
export const cssBackgroundImage = value => {
    let background = '{';

    if( value.imageUrl ){
        background += 'background-image:url('+value.imageUrl+');';
    }
    if( value.position ){
        background += 'background-position:'+value.position+';';
    }
    if( value.attachment ){
        background += 'background-attachment:'+value.attachment+';';
    }
    if( value.repeat ){
        background += 'background-repeat:'+value.repeat+';';
    }
    if( value.size ){
        background += 'background-size:'+value.size+';';
    }

    background += '}';
    if ( background != '{}' ) {
        return background;
    }
    return {};
};
