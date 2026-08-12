import * as cssHelper from './css-helper';

const replaceString = ( selector, key, value ) => {
    return selector.replace( new RegExp( key, "g" ), value );
};

const isEmpty = obj => {
    return typeof obj == 'object' && Object.keys(obj).length != 0 ? true : false;
};

const createWrapper = ( selector, ID ) => {
    return selector.replace( new RegExp( '{{HTMEGA_WRAPPER}}', "g" ), '.htmega-block-' + ID );
};

const objectReplace = ( wrapper, value ) => {
    let output = '';
    value.forEach(sel => {
        output += sel + ';';
    });
    return wrapper + '{' + output + '}';
};

const objectAppend = ( wrapper, value ) => {
    let output = '';
    value.forEach(sel => {
        output += wrapper + sel;
    });
    return output;
}; 

// Plain String / Number Field CSS Replace
const singleField = ( style, blockID, key, value ) => {
    value = typeof value != 'object' ? value : objectField( value ).data;
    
    if (typeof style == 'string') {
        if (style) {
            if (value !== undefined && value !== null && value !== '') {
                let wrapperData = createWrapper( style, blockID );
                if (typeof value == 'boolean') {
                    return [wrapperData];
                } else {
                    if (wrapperData.indexOf('{{') == -1 && wrapperData.indexOf('{') < 0) {
                        return [wrapperData + value];
                    } else {
                        return [replaceString(wrapperData, '{{' + key + '}}', value)];
                    }
                }
            } else {
                return [];
            }
        } else {
            return [createWrapper(value, blockID)];
        }
    } else {
        let output = [];
        style.forEach(sel => {
            output.push(replaceString(createWrapper(sel, blockID), '{{' + key + '}}', value));
        });
        return output;
    }

}; 

// Object Field CSS Replace
const objectField = data => {
    if (data.imageUrl) {
        return {
            data    : cssHelper.cssBackgroundImage(data),
            action  : 'append'
        };
    } else if (typeof data.type != 'undefined' || typeof data.width != 'undefined' || typeof data.color != 'undefined' ) {
        return {
            data    : cssHelper.cssBorder(data),
            action  : 'append'
        };
    } else if (typeof data.top != 'undefined' || typeof data.left != 'undefined' || typeof data.right != 'undefined' || typeof data.bottom != 'undefined') {
        return {
            data    : cssHelper.cssDimension(data),
            action  : 'replace'
        };
    } else {
        return {
            data    : '',
            action  : 'append'
        };
    }
};

// Check Dependency data
const checkDependency = (settings, selectData) => {
    let dependency = true;

    if ( selectData.hasOwnProperty('dependency') ) {

        selectData.dependency.forEach( data => {
            let previous = dependency;

            data = data[0];
            if ( data.condition == '==' ) {
                if ( typeof data.value == 'string' || typeof data.value == 'number' || typeof data.value == 'boolean' ) {
                    dependency = settings[data.key] == data.value;
                } else {
                    let select = false;
                    data.value.forEach(arrData => {
                        if (settings[data.key] == arrData) {
                            select = true;
                        }
                    });
                    if (select) {
                        dependency = true;
                    }else{
                        dependency = false;
                    }
                }
            } else if (data.condition == '!=') {
                if (typeof data.value == 'string' || typeof data.value == 'number' || typeof data.value == 'boolean') {
                    dependency = settings[data.key] != data.value;
                } else {
                    let select = false;
                    data.value.forEach(arrData => {
                        if (settings[data.key] != arrData) {
                            select = true;
                        }
                    });
                    if (select) {
                        dependency = true;
                    }
                }
            }
            dependency = previous == false ? false : dependency;
        });
    }

    return dependency;
};

/**
 * CSS Creator From Block Attribute
 * @param {Block Options} settings 
 * @param {Block name} blockName Block name
 * @param {Uniq Block ID} blockID Generate for Editor Component
 * @returns Return String
 */
export function cssCreator(settings, blockName, blockID) {
    let isInline = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
    if (!blockID) return;

    let allCss = '',
        desktop = [],
        laptop  = [],
        tablet  = [],
        mobile  = [],
        notResponsiveCss = [];

    Object.keys(settings).forEach(key => {
        const attributes = typeof blockName === 'string' ? wp.blocks.getBlockType(blockName).attributes : blockName;

        if (attributes[key] && attributes[key].hasOwnProperty('style')) {
            let selectData = attributes[key].style;

            if (selectData.hasOwnProperty('selector')) {
                let cssSelecor = selectData.selector;
                if ( checkDependency(settings, selectData) ) {
                    if ( typeof settings[key] == 'object' ) {
                        let device = false;
                        let dimension = '';

                        if ( settings[key].desktop ) {
                            device    = true;
                            dimension = typeof settings[key].desktop == 'object' ? objectField(settings[key].desktop).data : settings[key].desktop + (settings[key].unit || '');
                            desktop   = desktop.concat(singleField(cssSelecor, blockID, key, dimension));
                        }

                        if ( settings[key].laptop ) {
                            device    = true;
                            dimension = typeof settings[key].laptop == 'object' ? objectField(settings[key].laptop).data : settings[key].laptop + (settings[key].unit || '');
                            laptop    = laptop.concat(singleField(cssSelecor, blockID, key, dimension));
                        }

                        if ( settings[key].tablet ) {
                            device    = true;
                            dimension = typeof settings[key].tablet == 'object' ? objectField(settings[key].tablet).data : settings[key].tablet + (settings[key].unit || '');
                            tablet    = tablet.concat(singleField(cssSelecor, blockID, key, dimension));
                        }

                        if ( settings[key].mobile ) {
                            device    = true;
                            dimension = typeof settings[key].mobile == 'object' ? objectField(settings[key].mobile).data : settings[key].mobile + (settings[key].unit || '');
                            mobile    = mobile.concat(singleField(cssSelecor, blockID, key, dimension));
                        }

                        if (!device) {
                            // Object Field Type Only
                            const objectCss = objectField(settings[key]);
                            const reponsiveWrapper = createWrapper(cssSelecor, blockID);
                            if (typeof objectCss.data == 'object') {
                                if (Object.keys(objectCss.data).length != 0) {

                                    if ( objectCss.data.background ) {
                                        notResponsiveCss.push(reponsiveWrapper + objectCss.data.background);
                                    }

                                    // Typography
                                    if ( isEmpty( objectCss.data.desktop ) ) {
                                        desktop.push(objectReplace(reponsiveWrapper, objectCss.data.desktop));
                                    }
                                    if (isEmpty(objectCss.data.laptop)) {
                                        laptop.push(objectReplace(reponsiveWrapper, objectCss.data.laptop));
                                    }
                                    if (isEmpty(objectCss.data.tablet)) {
                                        tablet.push(objectReplace(reponsiveWrapper, objectCss.data.tablet));
                                    }
                                    if (isEmpty(objectCss.data.mobile)) {
                                        mobile.push(objectReplace(reponsiveWrapper, objectCss.data.mobile));
                                    }

                                    if (objectCss.data.simple) {
                                        notResponsiveCss.push(reponsiveWrapper + objectCss.data.simple);
                                    }
                                    if (objectCss.data.font) {
                                        desktop.unshift(objectCss.data.font);
                                    }

                                    if (objectCss.data.shape) {
                                        objectCss.data.shape.forEach(function (element) {
                                            notResponsiveCss.push(reponsiveWrapper + element);
                                        });
                                        if (isEmpty(objectCss.data.data.desktop)) {
                                            desktop.push(objectAppend(reponsiveWrapper, objectCss.data.data.desktop));
                                        }
                                        if (isEmpty(objectCss.data.data.laptop)) {
                                            laptop.push(objectAppend(reponsiveWrapper, objectCss.data.data.laptop));
                                        }
                                        if (isEmpty(objectCss.data.data.tablet)) {
                                            tablet.push(objectAppend(reponsiveWrapper, objectCss.data.data.tablet));
                                        }
                                        if (isEmpty(objectCss.data.data.mobile)) {
                                            mobile.push(objectAppend(reponsiveWrapper, objectCss.data.data.mobile));
                                        }
                                    }
                                }
                            } else if (objectCss.data && objectCss.data.indexOf('{{') == -1) {
                                if (objectCss.action == 'append') {
                                    notResponsiveCss.push(reponsiveWrapper + objectCss.data);
                                } else {
                                    notResponsiveCss.push(singleField(cssSelecor, blockID, key, objectCss.data));
                                }
                            }
                        }
                        if ( 'inset' in settings[key]) {
                            const {inset, horizontal, vertical, blur, spread, color} = settings[key];
                            const value = `${inset ? 'inset' : ''} ${horizontal !== '' ? horizontal + 'px' : ''} ${vertical !== '' ? vertical + 'px' : ''} ${blur !== '' ? blur + 'px' : ''} ${spread !== '' ? spread + 'px' : ''}  ${color}`
                            if(horizontal !== '' || vertical !== '' || blur !== '' || color !== '') {
                                notResponsiveCss = notResponsiveCss.concat(singleField(cssSelecor, blockID, key, value));
                            }
                        }
                    } else {
                        if (key == 'hideDesktop') {
                            if (isInline) {
                                notResponsiveCss = notResponsiveCss.concat('@media (min-width: 1200px) {' + singleField(cssSelecor, blockID, key, settings[key]) + '}');
                            }
                        } else if (key == 'hideLaptop') {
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
                            if (settings[key] !== undefined && settings[key] !== null && settings[key] !== '') {
                                notResponsiveCss = notResponsiveCss.concat(singleField(cssSelecor, blockID, key, settings[key]));
                            }
                        }
                    }
                }
            }

        }
    }); 

    // Join CSS
    if (desktop.length > 0) {
        allCss += desktop.join('');
    }

    // Laptop
    if (laptop.length > 0) {
        allCss += '@media (min-width: 992px) and (max-width: 1200px) {' + laptop.join('') + '}';
    }

    // Tablet
    if (tablet.length > 0) {
        allCss += '@media (min-width: 768px) and (max-width: 991px) {' + tablet.join('') + '}';
    }

    // Mobile
    if (mobile.length > 0) {
        allCss += '@media (max-width: 767px) {' + mobile.join('') + '}';
    }

    // All CSS
    if (notResponsiveCss.length > 0) {
        allCss += notResponsiveCss.join('');
    }

    if (isInline) {
        return allCss;
    }

};

/**
 * 
 * @param {Block Option} attributes Get from each block option
 * @param {Block name} name Uniq block name
 * @param {Block Uniq Id} blockUniqId Block uniq id we generate it from editor component.
 * @returns 
 */
export function cssCreatorForEditorMode( attributes, name, blockUniqId ){
    let allStyles = cssCreator( attributes, name, blockUniqId, true );
    allStyles = wp.element.renderToString( allStyles ) ? <style type="text/css">{ allStyles }</style> : null
    return allStyles
}