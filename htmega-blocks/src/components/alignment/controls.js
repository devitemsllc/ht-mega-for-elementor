 /**
  * WordPress dependencies
  */
 import { AlignmentToolbar } from '@wordpress/block-editor';
 
 /**
  * Internal dependencies
  */
 import { useControlUpdate } from "../../hooks/useControlUpdate";
  
 export const BlockControl = props => {
 
    const {
         
    } = props;

    const [ _value, _onChange ] = useControlUpdate( props.attribute, props.valueCallback, props.changeCallback );
    const value = typeof props.value === 'undefined' ? _value : props.value;
    const onChange = typeof props.onChange === 'undefined' ? _onChange : props.onChange;
 
    return (
        <AlignmentToolbar
            value={ value }
            onChange={ ( newValue ) => onChange( newValue ) }
        />
    );

}

BlockControl.defaultProps = {
    attribute: '',
    value: undefined,
    onChange: undefined
}