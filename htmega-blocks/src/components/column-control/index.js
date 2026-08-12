/**
 * Internal dependencies
 */
 import { useGetDeviceType } from "../../hooks/useGetDeviceType";
 import ResponsiveControl from "../responsive-control";
 import { useControlUpdate } from "../../hooks/useControlUpdate";
/**
 * WordPress dependencies
 */
 import { __ } from '@wordpress/i18n';
 import { PanelRow, RangeControl, BaseControl } from '@wordpress/components';


const ColumnControl = ( props ) => {

    const deviceType = useGetDeviceType();
    const deviceName = props.responsive ? deviceType.toLowerCase() : null;

    const [ _value, _onChange ] = useControlUpdate( props.attribute, deviceName, props.valueCallback, props.changeCallback );

    const label = typeof props.label === 'undefined' ? '' : props.label;
    const value = typeof props.value === 'undefined' ? _value : props.value;
	const onChange = typeof props.onChange === 'undefined' ? _onChange : props.onChange;

    return (
        <BaseControl>
            <PanelRow className={'htmega-column-control'}>
                <label className="htmega-component-label">{ label } { props.responsive && <ResponsiveControl responsive={'all'} /> }</label>
            </PanelRow>
            <RangeControl
                value={ value }
                onChange={ ( newValue ) => onChange( newValue ) }
                min={ props.min }
                step={ 1 }
                max={ props.max }
                allowReset={props.allowReset}
            />
        </BaseControl>
    );
};

ColumnControl.defaultProps = {
	allowReset: false,
    min:0,
    max:6,
	attribute: '',
	label: undefined,
	value: undefined,
	onChange: undefined,
}

export default ColumnControl;