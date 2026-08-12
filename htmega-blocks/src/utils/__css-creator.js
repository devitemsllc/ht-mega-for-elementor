const replaceData = (selector, key, value) => { 
    return selector.replace(new RegExp(key, "g"), value);
}; 

const isEmpty = obj => {
    return typeof obj == 'object' && Object.keys(obj).length != 0 ? true : false;
};

// {{HTMEGA_WRAPPER}} Replace
const replaceWarp = (selector, ID) => {
    return selector.replace( new RegExp('{{HTMEGA_WRAPPER}}', "g"), '.htmega-block-' + ID );
};

const objectReplace = (warp, value) => {
    let output = '';
    value.forEach(sel => {
        output += sel + ';';
    });
    return warp + '{' + output + '}';
};

const objectAppend = (warp, value) => {
    let output = '';
    value.forEach(sel => {
        output += warp + sel;
    });
    return output;
}; 

// Plain String/Number Field CSS Replace
const singleField = (style, blockID, key, value) => {
    value = typeof value != 'object' ? value : objectField(value).data;
    if (typeof style == 'string') {
        if (style) {
            if (value) {
                let warpData = replaceWarp(style, blockID);
                if (typeof value == 'boolean') {
                    return [warpData];
                } else {
                    if (warpData.indexOf('{{') == -1 && warpData.indexOf('{') < 0) {
                        return [warpData + value];
                    } else {
                        return [replaceData(warpData, '{{' + key + '}}', value)];
                    }
                }
            } else {
                return [];
            }
        } else {
            return [replaceWarp(value, blockID)]; // Custom CSS Field
        }
    } else {
        let output = [];
        style.forEach(sel => {
            output.push(replaceData(replaceWarp(sel, blockID), '{{' + key + '}}', value));
        });
        return output;
    }
}; 

// Object Field CSS Replace
const objectField = data => {
    if (data.openTypography) {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssTypography)(data),
            data: '',
            action: 'append'
        }; //Typography
    } else if (data.openBg) {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssBackground)(data),
            data: '',
            action: 'append'
        }; //background
    } else if (data.openBorder) {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssBorder)(data),
            data: '',
            action: 'append'
        }; //cssBorder
    } else if (data.openShadow && data.color) {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssBoxShadow)(data),
            data: '',
            action: 'append'
        }; //Shadow
    } else if (data.direction) {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssGradient)(data, 'return'),
            data: '',
            action: 'append'
        }; //cssGradient
    } else if (typeof data.top != 'undefined' || typeof data.left != 'undefined' || typeof data.right != 'undefined' || typeof data.bottom != 'undefined') {
        return {
            // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssDimension)(data),
            data: '',
            action: 'replace'
        }; //dimension
    } else if (data.openColor) {
        if (data.replace) {
            return {
                // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssColor)(data),
                data: '',
                action: 'replace'
            }; //Color Advanced
        } else {
            return {
                // data: (0,_CssHelper__WEBPACK_IMPORTED_MODULE_0__.cssColor)(data),
                data: '',
                action: 'append'
            }; //Color Advanced
        }
    } else {
        return {
            data: '',
            action: 'append'
        };
    }
};

const checkDepends = (settings, selectData) => {
    let _depends = true;
    if (selectData.hasOwnProperty('depends')) {
        selectData.depends.forEach(data => {
            let previous = _depends;
            if (data.condition == '==') {
                if (typeof data.value == 'string' || typeof data.value == 'number' || typeof data.value == 'boolean') {
                    _depends = settings[data.key] == data.value;
                } else {
                    let select = false;
                    data.value.forEach(arrData => {
                        if (settings[data.key] == arrData) {
                            select = true;
                        }
                    });
                    if (select) {
                        _depends = true;
                    }
                }
            } else if (data.condition == '!=') {
                if (typeof data.value == 'string' || typeof data.value == 'number' || typeof data.value == 'boolean') {
                    _depends = settings[data.key] != data.value;
                } else {
                    let select = false;
                    data.value.forEach(arrData => {
                        if (settings[data.key] != arrData) {
                            select = true;
                        }
                    });
                    if (select) {
                        _depends = true;
                    }
                }
            }
            _depends = previous == false ? false : _depends;
        });
    }
    return _depends;
};

export function cssCreator(settings, blockName, blockID) {
    let isInline = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
    if (!blockID) return;
    let __CSS = '',
    lg = [],
    md = [],
    sm = [],
    xs = [],
    notResponsiveCss = [];
    Object.keys(settings).forEach(key => {
        const attributes = typeof blockName === 'string' ? wp.blocks.getBlockType(blockName).attributes : blockName;
        if (attributes[key] && attributes[key].hasOwnProperty('style')) {
            // attributes[key].style.forEach((selectData, indexStyle) => {
                let selectData = attributes[key].style;
                if (selectData.hasOwnProperty('selector')) {
                    let cssSelecor = selectData.selector;
                    if (checkDepends(settings, selectData)) {
                        if (typeof settings[key] == 'object') {
                            let device = false;
                            let dimension = '';
                            if (settings[key].lg) {
                                // Exta Large
                                device = true;
                                dimension = typeof settings[key].lg == 'object' ? objectField(settings[key].lg).data : settings[key].lg + (settings[key].unit || '');
                                lg = lg.concat(singleField(cssSelecor, blockID, key, dimension));
                            }
                            if (settings[key].md) {
                                // Desktop
                                device = true;
                                dimension = typeof settings[key].md == 'object' ? objectField(settings[key].md).data : settings[key].md + (settings[key].unit || '');
                                md = md.concat(singleField(cssSelecor, blockID, key, dimension));
                            }
                            if (settings[key].sm) {
                                // Tablet
                                device = true;
                                dimension = typeof settings[key].sm == 'object' ? objectField(settings[key].sm).data : settings[key].sm + (settings[key].unit || '');
                                sm = sm.concat(singleField(cssSelecor, blockID, key, dimension));
                            }
                            if (settings[key].xs) {
                                // Phone
                                device = true;
                                dimension = typeof settings[key].xs == 'object' ? objectField(settings[key].xs).data : settings[key].xs + (settings[key].unit || '');
                                xs = xs.concat(singleField(cssSelecor, blockID, key, dimension));
                            }
                            if (!device) {
                                // Object Field Type Only
                                const objectCss = objectField(settings[key]);
                                const repWarp = replaceWarp(cssSelecor, blockID);
                                if (typeof objectCss.data == 'object') {
                                    if (Object.keys(objectCss.data).length != 0) {
                                        if (objectCss.data.background) {
                                            notResponsiveCss.push(repWarp + objectCss.data.background);
                                        } // Typography
                                        if (isEmpty(objectCss.data.lg)) {
                                            lg.push(objectReplace(repWarp, objectCss.data.lg));
                                        }
                                        if (isEmpty(objectCss.data.md)) {
                                            md.push(objectReplace(repWarp, objectCss.data.md));
                                        }
                                        if (isEmpty(objectCss.data.sm)) {
                                            sm.push(objectReplace(repWarp, objectCss.data.sm));
                                        }
                                        if (isEmpty(objectCss.data.xs)) {
                                            xs.push(objectReplace(repWarp, objectCss.data.xs));
                                        }
                                        if (objectCss.data.simple) {
                                            notResponsiveCss.push(repWarp + objectCss.data.simple);
                                        }
                                        if (objectCss.data.font) {
                                            lg.unshift(objectCss.data.font);
                                        }
                                        if (objectCss.data.shape) {
                                            objectCss.data.shape.forEach(function (el) {
                                                notResponsiveCss.push(repWarp + el);
                                            });
                                            if (isEmpty(objectCss.data.data.lg)) {
                                                lg.push(objectAppend(repWarp, objectCss.data.data.lg));
                                            }
                                            if (isEmpty(objectCss.data.data.md)) {
                                                md.push(objectAppend(repWarp, objectCss.data.data.md));
                                            }
                                            if (isEmpty(objectCss.data.data.sm)) {
                                                sm.push(objectAppend(repWarp, objectCss.data.data.sm));
                                            }
                                            if (isEmpty(objectCss.data.data.xs)) {
                                                xs.push(objectAppend(repWarp, objectCss.data.data.xs));
                                            }
                                        }
                                    }
                                } else if (objectCss.data && objectCss.data.indexOf('{{') == -1) {
                                    if (objectCss.action == 'append') {
                                        notResponsiveCss.push(repWarp + objectCss.data);
                                    } else {
                                        notResponsiveCss.push(singleField(cssSelecor, blockID, key, objectCss.data));
                                    }
                                }
                            }
                        } else {
                            if (key == 'hideExtraLarge') {
                                if (isInline) {
                                    notResponsiveCss = notResponsiveCss.concat('@media (min-width: 1200px) {' + singleField(cssSelecor, blockID, key, settings[key]) + '}');
                                }
                            } else if (key == 'hideDesktop') {
                                if (isInline) {
                                    notResponsiveCss = notResponsiveCss.concat('@media only screen and (max-width: 1199px) and (min-width: 991px) {' + singleField(cssSelecor, blockID, key, settings[key]) + '}');
                                }
                            } else if (key == 'hideTablet') {
                                if (isInline) {
                                    notResponsiveCss = notResponsiveCss.concat('@media only screen and (max-width: 992px) and (min-width: 767px) {' + singleField(cssSelecor, blockID, key, settings[key]) + '}');
                                }
                            } else if (key == 'hideMobile') {
                                if (isInline) {
                                    notResponsiveCss = notResponsiveCss.concat('@media (max-width: 768px) {' + singleField(cssSelecor, blockID, key, settings[key]) + '}');
                                }
                            } else {
                                if (settings[key]) {
                                    notResponsiveCss = notResponsiveCss.concat(singleField(cssSelecor, blockID, key, settings[key]));
                                }
                            }
                        }
                    }
                }
            // });
        }
    }); 

    // Join CSS
    if (lg.length > 0) {
        __CSS += lg.join('');
    } 
    //lg
    if (md.length > 0) {
         __CSS += '@media (max-width: 1199px) {' + md.join('') + '}';
        } 
        //md
        if (sm.length > 0) {
            __CSS += '@media (max-width: 992px) {' + sm.join('') + '}';
        } 
        //sm
        if (xs.length > 0) {
            __CSS += '@media (max-width: 768px) {' + xs.join('') + '}';
        } 
        //xs
        if (notResponsiveCss.length > 0) {
            __CSS += notResponsiveCss.join('');
        }
        if (isInline) {
            return __CSS;
        } 
        // Set CSS
        setDevice(__CSS, blockID);
    };

    // Check Device
    const setDevice = (styleCss, blockID) => {
        const selectPost = wp.data.select("core/edit-post");
        const currentDevice = selectPost ? selectPost.__experimentalGetPreviewDeviceType() : '';
        if (currentDevice && currentDevice != 'Desktop') {
            setTimeout(function () {
                setStyle(window.document.getElementsByName('editor-canvas')[0].contentDocument, styleCss, blockID);
            }, 0);
        } else {
            setStyle(window.document, styleCss, blockID);
        }
    };

    // Set CSS to Head
    const setStyle = (styleSelector, styleCss, blockID) => {
        if (styleSelector.getElementById('htmega-block-' + blockID) === null) {
            let cssInline = document.createElement('style');
            cssInline.type = 'text/css';
            cssInline.id = 'htmega-block-' + blockID;
            if (cssInline.styleSheet) {
                cssInline.styleSheet.cssText = styleCss;
            } else {
                cssInline.innerHTML = styleCss;
            }
            styleSelector.getElementsByTagName("head")[0].appendChild(cssInline);
        } else {
            styleSelector.getElementById('htmega-block-' + blockID).innerHTML = styleCss;
        }
    };