/**
 * @file
 * Autofills the event map field from the location address fields, and toggles
 * the "Disable Google Maps link" checkbox based on the event format.
 */

(function ($, Drupal, once) {

  const ADDRESS_PREFIX = 'edit-field-event-location-0-address-';

  /**
   * Builds a data-drupal-selector attribute selector.
   */
  function bySelector(selector) {
    return '[data-drupal-selector="' + selector + '"]';
  }

  /**
   * Builds the map text from the location fields and sets the map field.
   */
  function generateMapText() {
    const addressLine1 = $(bySelector(ADDRESS_PREFIX + 'address-line1')).val();
    const addressLine2 = $(bySelector(ADDRESS_PREFIX + 'address-line2')).val();
    const administrativeArea = $(bySelector(ADDRESS_PREFIX + 'administrative-area')).val();
    const locality = $(bySelector(ADDRESS_PREFIX + 'locality')).val();
    const countryText = $(bySelector(ADDRESS_PREFIX + 'country-code') + ' option:selected').text();
    const postalCode = $(bySelector(ADDRESS_PREFIX + 'postal-code')).val();

    const addressComponents = [addressLine1, addressLine2, locality, administrativeArea, postalCode, countryText];
    const filteredComponents = addressComponents.filter(component => component !== null && component !== undefined && component !== '');

    $(bySelector('edit-field-event-map-0-value')).val(filteredComponents.join(', '));
  }

  Drupal.behaviors.ubc_apsc_event_autofill = {
    attach: function (context) {
      const locationFields = [
        'address-line1',
        'address-line2',
        'administrative-area',
        'locality',
        'postal-code',
      ].map(name => bySelector(ADDRESS_PREFIX + name));

      // Regenerate the map text whenever a location field changes.
      once('ubc-apsc-autofill-location', locationFields.join(', '), context).forEach(function (element) {
        $(element).on('change', generateMapText);
      });

      // Listen for changes on the Event format dropdown.
      once('ubc-apsc-autofill-format', bySelector('edit-field-event-format'), context).forEach(function (element) {
        $(element).on('change', function () {
          // Get the text of the selected option.
          const selectedText = $(this).find('option:selected').text();

          $(bySelector('edit-field-disable-google-maps-link-value')).prop('checked', selectedText === 'Online Event');
        });
      });
    }
  };

})(jQuery, Drupal, once);
