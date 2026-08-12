import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/components';
const RepeaterControl = ({title, index, handleActive, isActive, handleRemove, children}) => {
    
    return (
        <div className="htmega-repeater-control">
            <div className="htmega-repeater-control-head" onClick={ (event) => handleActive( event, index ) }>
                <div className="htmega-repeater-control-title">
                    { title }
                </div>
                <Button
                    className='htmega-repeater-control-remove'
                    icon="no-alt"
                    label={ __('Delete', 'htmega-addons') }
                    onClick={ () => handleRemove( index ) }
                />
            </div>
            <div className={`htmega-repeater-control-body${isActive ? ' htmega-repeater-control-active' : ''}`}>
                {children}
            </div>
        </div>
    );
}

export default RepeaterControl;
