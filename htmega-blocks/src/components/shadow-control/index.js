import { __ } from '@wordpress/i18n';
import { ToggleControl, RangeControl } from '@wordpress/components';
import { PopoverControl, ColorControl } from '../../components';

/**
 * BackgroundControl Component
 * @param {object} props - The component props.
 * @param {object} props.value - Box Shadow value.
 * @param {object} props.attributeKeys - The attributes key.
 * @param {function} props.setAttributes - The setAttributes function.
 */
const ShadowControl = ({value, attributesKey, setAttributes, reset, onReset}) => {
    return (
        <PopoverControl icon='edit' iconSize={18} label='Box Shadow' reset={reset} onReset={onReset}>
            <ToggleControl
                label={ __('Shadow Position Inset', 'htmega-addons') }
                checked={ value.inset }
                onChange={ () => setAttributes( { [attributesKey]: { ...value, inset: !value.inset } } ) }
            />
            <ColorControl
                label='Color'
                color={value.color}
                onChangeColor={(newColor) => setAttributes( { [attributesKey]: { ...value, color: newColor } } ) }
            />
            <RangeControl
                label={ __( 'Horizontal', 'htmega-addons' ) }
                value={ value.horizontal }
                onChange={ ( newValue ) => setAttributes( { [attributesKey]: { ...value, horizontal: newValue } } ) }
                min={ -100 }
                step={ 1 }
                max={ 100 }
            />
            <RangeControl
                label={ __( 'Vertical', 'htmega-addons' ) }
                value={ value.vertical }
                onChange={ ( newValue ) => setAttributes( { [attributesKey]: { ...value, vertical: newValue } } ) }
                min={ -100 }
                step={ 1 }
                max={ 100 }
            />
            <RangeControl
                label={ __( 'Blur', 'htmega-addons' ) }
                value={ value.blur }
                onChange={ ( newValue ) => setAttributes( { [attributesKey]: { ...value, blur: newValue } } ) }
                min={ -100 }
                step={ 1 }
                max={ 100 }
            />
            <RangeControl
                label={ __( 'Spread', 'htmega-addons' ) }
                value={ value.spread }
                onChange={ ( newValue ) => setAttributes( { [attributesKey]: { ...value, spread: newValue } } ) }
                min={ -100 }
                step={ 1 }
                max={ 100 }
            />
        </PopoverControl>
    );
}


export default ShadowControl;