/**
 * Internal dependencies
 */

import { useGetDeviceType } from "../../hooks/useGetDeviceType";
import ResponsiveButton from "../responsive-control";
/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Fragment } from '@wordpress/element';
import { PanelRow, Button, __experimentalNumberControl as NumberControl, BaseControl } from '@wordpress/components';

/**
 * DimensionsControl controls
 */


 // Sample Attibute 

//  "titleMargin": {
//     "type": "object",
//     "default": {
//         "desktop":{
//             "top":"",
//             "right":"",
//             "bottom":"",
//             "left":"",
//             "unit":"px",
//             "link":"yes"
//         },
//         "laptop":{
//             "top":"",
//             "right":"",
//             "bottom":"",
//             "left":"",
//             "unit":"px",
//             "link":"yes"
//         },
//         "tablet":{
//             "top":"",
//             "right":"",
//             "bottom":"",
//             "left":"",
//             "unit":"px",
//             "link":"yes"
//         },
//         "mobile":{
//             "top":"",
//             "right":"",
//             "bottom":"",
//             "left":"",
//             "unit":"px",
//             "link":"yes"
//         },
//         "device":"desktop"
//     }
// },

 const DimensionsControl = ( props ) => {

    const deviceType = useGetDeviceType();
    const deviceName = deviceType.toLowerCase();

        const {
			setAttributes,
            label,
            dimensions,
            attributesKey
        } = props;

        const onChangeData = ( newValue, dataKey ) => {
			const newDimensions = { ...dimensions };

            let linkAll = props.responsive ? ( newDimensions[deviceName]?.link || 'yes' ) : newDimensions?.link || 'yes';
            let unit = props.responsive ? ( newDimensions[deviceName]?.unit || 'px' ) : newDimensions?.unit || 'px';

            if( props.responsive ){

                if( linkAll === 'yes' ){
                    newDimensions[deviceName] = {
                        top : newValue,
                        right : newValue,
                        bottom : newValue,
                        left : newValue,
                        link : 'yes',
                        unit: unit,
                    };
                }else{
                    newDimensions[deviceName] = {
                        top : newDimensions[deviceName]?.top || '0',
                        right : newDimensions[deviceName]?.right || '0',
                        bottom : newDimensions[deviceName]?.bottom || '0',
                        left : newDimensions[deviceName]?.left || '0',
                        link : 'no',
                        unit: unit,
                        [dataKey] : newValue,
                    };
                }
            }else{
                if( linkAll === 'yes' ){
                    newDimensions.top = newValue;
                    newDimensions.right = newValue;
                    newDimensions.bottom = newValue;
                    newDimensions.left = newValue;
                    newDimensions.link = 'yes';
                }else{
                    newDimensions.top = newDimensions?.top || '0';
                    newDimensions.right = newDimensions?.right || '0';
                    newDimensions.bottom = newDimensions?.bottom || '0';
                    newDimensions.left = newDimensions?.left || '0';
                    newDimensions.link = 'no';
                    newDimensions[dataKey] = newValue;
                }
            }

			setAttributes( { [ attributesKey ]: newDimensions } );
            
		};
        
        const setLinkAllHandler = () => {
            const newDimensions = { ...dimensions };

            if( props.responsive ){
                if( newDimensions.hasOwnProperty( deviceName ) ){
                    newDimensions[deviceName].link = newDimensions[deviceName].link === 'yes' ? 'no' : 'yes';
                }else{
                    newDimensions[deviceName] = {
                        link: 'no',
                    };
                }
            }else{
                newDimensions.link = newDimensions.link === 'yes' ? 'no' : 'yes';
            }

            setAttributes( { [ attributesKey ]: newDimensions } );
        };

        const onClickUnit = ( event ) => {
            const newDimensions = { ...dimensions };
            let unitValue = event.target.getAttribute("data-value");
            if( props.responsive ){
                if( newDimensions.hasOwnProperty( deviceName ) ){
                    newDimensions[deviceName].unit = unitValue;
                }else{
                    newDimensions[deviceName] = {
                        unit: unitValue,
                    };
                }
            }else{
                newDimensions.unit = unitValue;
            }
			setAttributes( { [ attributesKey ]: newDimensions } );
        };

        let top = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].top : ( dimensions.top ? dimensions.top : '' ),
            right = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].right : ( dimensions.right ? dimensions.right : '' ),
            bottom = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].bottom : ( dimensions.bottom ? dimensions.bottom : '' ),
            left = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].left : ( dimensions.left ? dimensions.left : '' ),
            unit = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].unit : ( dimensions.unit ? dimensions.unit : 'px' ),
            link = dimensions.hasOwnProperty( deviceName ) ? dimensions[deviceName].link : ( dimensions.link ? dimensions.link : 'yes' );
 
        return (
            <Fragment>
 
                <BaseControl className="htmega-dimensions-control">
                    
                    <PanelRow className={'htmega-panel-row-height-auto htmega-dimensions-control-head'} style={{ minHeight: 'auto', justifyContent: 'flex-start' }}>
                        <label className="htmega-component-label">{ label }</label>
                        { props.responsive && <ResponsiveButton responsive={'all'} /> }
                        <div className='htmega-dimensions-control-units-choices'>
                            <span className={ unit === 'px' && 'unit-active' } data-value='px' onClick={ onClickUnit }>{ __('PX', 'htmega-addons') }</span>
                            <span className={ unit === '%' && 'unit-active' } data-value='%' onClick={ onClickUnit }>{ __('%', 'htmega-addons') }</span>
                            <span className={ unit === 'em' && 'unit-active' } data-value='em' onClick={ onClickUnit }>{ __('EM', 'htmega-addons') }</span>
                        </div>
                    </PanelRow>

                    <PanelRow>
                        <NumberControl
                            label={ __( 'Top', 'htmega-addons' ) }
                            isShiftStepEnabled={ true }
                            onChange={ ( newValue ) => onChangeData( newValue, 'top' ) }
                            shiftStep={ 10 }
                            value={ top }
                            labelPosition={'bottom'}
                        />
                        <NumberControl
                            label={ __( 'Right', 'htmega-addons' ) }
                            isShiftStepEnabled={ true }
                            onChange={ ( newValue ) => onChangeData( newValue, 'right' ) }
                            shiftStep={ 10 }
                            value={ right }
                            labelPosition={'bottom'}
                        />
                        <NumberControl
                            label={ __( 'Bottom', 'htmega-addons' ) }
                            isShiftStepEnabled={ true }
                            onChange={ ( newValue ) => onChangeData( newValue, 'bottom' ) }
                            shiftStep={ 10 }
                            value={ bottom }
                            labelPosition={'bottom'}
                        />
                        <NumberControl
                            label={ __( 'Left', 'htmega-addons' ) }
                            isShiftStepEnabled={ true }
                            onChange={ ( newValue ) => onChangeData( newValue, 'left' ) }
                            shiftStep={ 10 }
                            value={ left }
                            labelPosition={'bottom'}
                        />

                        <Button
							icon='admin-links'
                            iconSize={16}
							value= 'yes'
							isPrimary= { ( link === 'yes' ) }
                			isSecondary= { link !== 'yes' }
							onClick={ setLinkAllHandler }
                			title= { __('Link values together',  'htmega-addons') }
                            showTooltip={true}
						/>
                    </PanelRow>

                </BaseControl>

            </Fragment>
         );
     
}

DimensionsControl.defaultProps = {
	dimensions: {
        top:"",
        right:"",
        bottom:"",
        left:"",
        unit:"px",
        link:"yes"
    }
}
 
export default DimensionsControl;