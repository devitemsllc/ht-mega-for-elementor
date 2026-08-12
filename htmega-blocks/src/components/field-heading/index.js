/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 
 /**
  * FieldHeading
  */
 
 const FieldHeading = ( props ) => {

    const { label, layout, styles } = props;

    const styleTitle = {}
    if( layout !== 'one' ){
        styleTitle.padding = 0
    }

    return (
        <div className="htmega-control-section-title-area" style={ styles }>
            <span className="htmega-control-section-title" style={ styleTitle }>{ label }</span>
            { layout === 'one' && <hr/> }
        </div>
    );
     
}

FieldHeading.defaultProps = {
	label: '',
	layout: 'one',
    styles: {}
}
 
export default FieldHeading;