 /**
  * WordPress dependencies
  */
 import { __ } from '@wordpress/i18n';
 import {
    Button,
	ButtonGroup,
    Dashicon
} from '@wordpress/components';

/**
 * External dependencies
 */
 import { omit } from 'lodash';

/**
 * Internal dependencies
 */
import { useControlUpdate } from "../../hooks/useControlUpdate";
import { ResetButton } from "../base-control/reset-button";

const ALIGN_OPTIONS = [
	{ 
        value: "left",
        title: __( 'Align Left', 'htmega-addons' ),
        icon: __(<Dashicon icon={"editor-alignleft"} />)
    },
	{ 
        value: "center",
        title: __( 'Align Center', 'htmega-addons' ),
        icon: __(<Dashicon icon={"editor-aligncenter"} />)
    },
	{ 
        value: "right",
        title: __( 'Align Right', 'htmega-addons' ),
        icon: __(<Dashicon icon={"editor-alignright"} />)
    },
	// {
    //     value: "justify",
    //     title: __( 'Align Justify', 'htmega-addons' ),
    //     icon: __(<Dashicon icon={"editor-justify"} />), 
    // }
];

const FLEX_HORIZONTAL_ALIGN_OPTIONS = [
	{
		value: 'flex-start',
		title: __( 'Align Left', 'htmega-addons' ),
		icon: __(<Dashicon icon={"align-pull-left"} />)
	},
	{
		value: 'center',
		title: __( 'Align Center', 'htmega-addons' ),
		icon: __(<Dashicon icon={"align-center"} />)
	},
	{
		value: 'flex-end',
		title: __( 'Align Right', 'htmega-addons' ),
		icon: __(<Dashicon icon={"align-pull-right"} />)
	},
];

const ALLCONTROLS = {
	'align': ALIGN_OPTIONS,
	'flex': FLEX_HORIZONTAL_ALIGN_OPTIONS
};
 
export const InspectorControl = props => {

    const {
        options,
        justified,
    } = props;

    const controls = typeof options === 'string' ? ALLCONTROLS[ options ] : options;

    const [ _value, _onChange ] = useControlUpdate( props.attribute, props.valueCallback, props.changeCallback );

    const label = typeof props.label === 'undefined' ? '' : props.label;
    const value = typeof props.value === 'undefined' ? _value : props.value;
	const onChange = typeof props.onChange === 'undefined' ? _onChange : props.onChange;

    return (
        <div className="components-base-control components-alignment-control">
            <label className='htmega-component-label'>{label}</label>
            <ButtonGroup
                    children={
                        controls
                        .filter( option => {
                            return ! justified ? option.value !== 'justify' : true
                        } )
                        .map( ( option, index ) => {
                            const controlProps = {
                                ...( omit( option, 'controls', 'show' ) ),
                                onClick: () => {
                                    // Toggle only.
                                    if ( props.isToggleOnly && option.value === value ) {
                                        return
                                    }
                                    onChange( option.value !== value ? option.value : '' )
                                },
                                variant: value !== option.value ? "secondary" : 'primary',
                                isSmall: props.isSmall,
                                children: ! option.icon ? option.custom || <span className="htmega-toolbar-control__text-button">{ option.title }</span> : null,
                            }
                            return <Button key={ index } { ...controlProps } />
                        } )
                    }
                    className="htmega-alignment-btn-group"
                />
            <ResetButton
				allowReset={ props.allowReset }
				showReset={ props.showReset }
				value={ value }
				default={ props.default }
				onChange={ onChange }
			/>
        </div>
    );
}

InspectorControl.defaultProps = {
	isSmall: false,
	isToggleOnly: false,
    options:'align',
    default: '',

	allowReset: true,
	showReset: false,

	attribute: '',

    justified: false,
	label: undefined,
	value: undefined,
	onChange: undefined,
    
};