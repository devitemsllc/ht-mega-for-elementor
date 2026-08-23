 /**
  * WordPress dependencies
  */
 import { __ } from '@wordpress/i18n'
 import { Dashicon, Button } from '@wordpress/components'
 import { useCallback, memo, forwardRef } from '@wordpress/element'
 import classnames from 'classnames';

 const ResetButton_ = forwardRef(( props, ref ) => {
	const className = classnames( [
		props.className,
		'htmega-button-component',
	] )
	return <Button { ...props } className={ className } ref={ ref } />
});

 
const icon = <Dashicon icon="image-rotate" />
 
export const ResetButton = memo( props => {
    const showReset = props.showReset !== null
        ? props.showReset
        : ( typeof props.value !== 'undefined' && props.value !== props.default && props.value !== props.placeholder )
 
    const onChange = useCallback( () => {
        props.onChange( typeof props.default === 'undefined' ? '' : props.default )
    }, [ props.onChange, props.default ] )
 
    return ( props.allowReset && showReset &&
        <ResetButton_
            className="htmega-control__reset-button"
            isSmall
            isTertiary
            aria-label={ __( 'Reset', 'htmega-addons' ) }
            onClick={ onChange }
            icon={ icon }
        />
    )
 } )
 
ResetButton.defaultProps = {
    allowReset: true,
    showReset: null,
    value: '',
    default: '',
    onChange: null,
} 