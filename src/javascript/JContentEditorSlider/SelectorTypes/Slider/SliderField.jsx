import React from 'react';
import PropTypes from 'prop-types';
import {Typography} from '@jahia/moonstone';
import './SliderField.css';

// Same range as the former Material-UI slider defaults, which suit the shipped `percent` property.
const MIN = 0;
const MAX = 100;
const STEP = 1;

const SliderField = ({id, field, value, onChange}) => {
    // Value arrives as a string from the Content Editor; the range input needs a number.
    // parseFloat (not Number) is used so that empty / null / undefined parse to NaN
    // and fall through to the 0 default — Number('') would silently coerce to 0 and
    // bypass the guard. Dirty JCR data (e.g. 'abc') is likewise defaulted to 0.
    const numericValue = parseFloat(value);
    const sliderValue = Number.isFinite(numericValue) ? numericValue : 0;

    return (
        <div className="slider-field">
            <input id={id}
                   type="range"
                   className="slider-field_input"
                   name={field.name}
                   min={MIN}
                   max={MAX}
                   step={STEP}
                   disabled={field.readOnly}
                   aria-label={field.displayName || field.name}
                   value={sliderValue}
                   onChange={event => {
                       // The Content Editor stores the value as a string
                       onChange(event.target.value);
                   }}
            />
            {/* The input already exposes its value to assistive technologies */}
            <Typography className="slider-field_value" component="span" variant="body" aria-hidden="true">
                {sliderValue}
            </Typography>
        </div>
    );
};

SliderField.propTypes = {
    field: PropTypes.shape({
        name: PropTypes.string.isRequired,
        displayName: PropTypes.string,
        readOnly: PropTypes.bool
    }).isRequired,
    id: PropTypes.string.isRequired,
    value: PropTypes.string,
    onChange: PropTypes.func.isRequired
};

SliderField.displayName = 'Slider';

export default SliderField;
