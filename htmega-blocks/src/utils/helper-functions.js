import { cssBorder } from './css-helper';
/**
 * CSS generate
 * @param {String CSS value} value 
 * @param {CSS property} property 
 * @param {String css important} important 
 * @returns 
 */
export function HtmegaGenerateCss ( value, property, important = '' ) {
    if ( typeof value !== 'undefined' && value != '') {
        return `${ property }: ${ value }${ important };`;
    }else{
        return '';
    }
};

/**
 * Get Array Column
 * @param {String} needle 
 * @param {Array} haystack
 * @returns 
 */
export function HtmegaInArray(needle, haystack) {
    var length = haystack.length;
    for(var i = 0; i < length; i++) {
        if(haystack[i] == needle) return true;
    }
    return false;
}

/**
 * Get Array Column
 * @param {Array} array 
 * @param {Array Column} column
 * @returns 
 */
export function HtmegaGetArrayColumn ( array, column ){
    let values = [];
    values = array.map( ( item ) => {
        return ( item.hasOwnProperty( column ) === true ) ? item[column] : '';
    } );
    return values.filter( ( item ) => item !== '' );
};

/**
 * Array Move
 * @param {Array} array 
 * @param {from} from
 * @param {to} to
 * @returns 
 */
export function HtmegaArrayMove( array, from, to ) {

    array = array.slice();
    array.splice(to < 0 ? array.length + to : to, 0, array.splice(from, 1)[0]);
  
    return array;
}

/**
 * Dimention Generate
 * @param {Array Block attribute} attributes 
 * @param {*} attributeName 
 * @param {*} property 
 * @param {*} important 
 * @returns 
 */
export function HtmegaDimensionGenerate ( value, property, important = '' ) {
    let dimensions = value ? value : {};
    let cssDimension = '';

    if( dimensions.top != '' || dimensions.right != '' || dimensions.bottom != '' || dimensions.left != '' ){
        let unit = dimensions.unit ? dimensions.unit : 'px';
        cssDimension = (dimensions.top || 0) + unit + ' ' + (dimensions.right || 0) + unit + ' ' + (dimensions.bottom || 0) + unit + ' ' + (dimensions.left || 0) + unit;
    }
    let generateDimention = HtmegaGenerateCss( cssDimension, property, important );
    return generateDimention != '' ? generateDimention : '';

};

/**
 * Generate Backgroud CSS
 * @param {object} value 
 * @param {string} important 
 * @returns 
 */
export function HtmegaBackgroundGenerate( value, important = '' ){
    let background = value ? value : {},
        backgroundProperty = '';

    if( background.imageUrl ){
        backgroundProperty += HtmegaGenerateCss( 'url('+background.imageUrl+')', 'background-image', important );
    }
    if( background.position ){
        backgroundProperty += HtmegaGenerateCss( background.position, 'background-position', important );
    }
    if( background.attachment ){
        backgroundProperty += HtmegaGenerateCss( background.attachment, 'background-attachment', important );
    }
    if( background.repeat ){
        backgroundProperty += HtmegaGenerateCss( background.repeat, 'background-repeat', important );
    }
    if( background.size ){
        backgroundProperty += HtmegaGenerateCss( background.size, 'background-size', important );
    }

    return backgroundProperty;

}

/**
 * Generate Border CSS
 * @param {object} value
*/
export function HtmegaBorderGenerate( value ){

    if( typeof value != 'undefined' && typeof value?.type != 'undefined' && value?.type != '' ){

        const borderData = cssBorder( value );
        let borderCss = '';

        borderCss = `border-color: ${value.color ? value.color : '#f56640'}; border-style: ${value.type ? value.type : 'solid'};`;
        if( borderData?.desktop ){
            borderCss += borderData.desktop;
        }else{
            borderCss = borderData?.simple.replace(/[{}]/g, "");
        }

        return borderCss;
    }else{
        return '';
    }
}

/**
 * Generate Box Shadow CSS
 * @param {object} value
*/
export function HtmegaShadowGenerate( value ){
    if( typeof value !== 'undefined' && value !== '' ){
        return `box-shadow: ${value.inset ? 'inset' : ''} ${value.horizontal !== '' ? value.horizontal+'px' : ''} ${value.vertical !== '' ? value.vertical+'px' : ''} ${value.blur !== '' ? value.blur+'px' : ''} ${value.spread !== '' ? value.spread+'px' : ''} ${value.color};`;
    }else{
        return '';
    }
}

/**
 * 
 * @param {array} categories 
 * @param {int} limit 
 * @returns 
 */
export function HtMegaGetCategoryHTML( categories, limit ){
    let categoryHtml;
    categoryHtml = categories.map( (category, index) =>{
        if ( index > (limit - 1) ) {
            return;
        }
        return(
            <a href={category.url} tabindex={index}>{category.name}</a>
        )
    });
    return categoryHtml;
}

/**
 * Returns the current block editor head
 * element.
 *
 * @return {HTMLDocument} the head document
 */
 export const getDocumentHead = () => {
	let head = document.querySelector( 'head' )

	if ( hasEditingContent() ) {
		head = document.querySelector( 'iframe[name="editor-canvas"]' ).contentWindow.document.querySelector( 'head' )
	}

	return head
}

/**
 * Checks whether the editing template window is open.
 *
 * @return {boolean} true if open.
 */
export const hasEditingContent = () => !! document.querySelector( 'iframe[name="editor-canvas"]' )


/**
 * Update nested Value
 * @param {array} keys 
 * @param {mixed} value 
 * @returns {object}
 */
export const updateNestedValue = (keys, value) => {
    const newObj = {};
    const lastKeyIndex = keys.length - 1;
    keys.reduce((acc, key, index) => {
        if (index === lastKeyIndex) {
            console.log(key);
            acc[key] = value;
        } else {
            acc[key] = { ...acc[key] };
        }
        return acc[key];
    }, newObj);
    return newObj;
}