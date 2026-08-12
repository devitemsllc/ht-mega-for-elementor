import { __ } from '@wordpress/i18n';
import { SelectControl } from '@wordpress/components';
import { Fragment } from '@wordpress/element';
import {
    PopoverControl,
	DimensionsControl,
    ColorControl
} from "../../components";

import { BORDER_STYLES } from "../../constants";

/**
 * BackgroundControl Component
 * @param {object} props - The component props.
 * @param {object} props.values - Border values with key value pairs - {"borderType": value, "borderWidth": value, "borderColor": value}.
 * @param {object} props.attributeKeys - The attribute keys - {"borderType": "attributeKey", "borderWidth": "attributeKey", "borderColor": "attributeKey"}.
 * @param {function} props.setAttributes - The setAttributes function - setAttributes={setAttributes}.
 * @param {object} props.reset - The setAttributes function - setAttributes={setAttributes}.
 * @param {function} props.onReset - The setAttributes function - setAttributes={setAttributes}.
 */
const BorderControl = ({values, attributeKeys, setAttributes, reset}) => {
    return (
        <PopoverControl icon='edit' iconSize={18} label='Border' reset={values['borderType'] !== ''} onReset={() => {
            setAttributes( {
                [attributeKeys['borderType']]: '',
                [attributeKeys['borderWidth']]: {
                    "top":"",
                    "right":"",
                    "bottom":"",
                    "left":"",
                    "unit":"px",
                    "link":"yes"
                },
                [attributeKeys['borderColor']]: ''
            })
        }}>
            <SelectControl
                label={ __( 'Border Type', 'htmega-addons' ) }
                value={ values['borderType'] }
                options={ BORDER_STYLES }
                onChange={ ( borderType ) => setAttributes( { [attributeKeys['borderType']]: borderType } ) }
            />
            {values['borderType'] !== 'none' && values['borderType'] !== '' && <Fragment>
                <DimensionsControl 
                    label={ __('Border Width', 'htmega-addons') }
                    dimensions={ values['borderWidth'] }
                    attributesKey={ [attributeKeys['borderWidth']] }
                    setAttributes={ setAttributes }
                />
                <ColorControl
                    label={ __('Border Color', 'htmega-addons') }
                    color={values['borderColor']}
                    onChangeColor={(color) => setAttributes({[attributeKeys['borderColor']]: color})}
                />
            </Fragment>}
        </PopoverControl>
    );
}

export default BorderControl;