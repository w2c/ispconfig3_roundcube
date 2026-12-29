window.rcmail && rcmail.addEventListener('init', function (evt) {
    rcmail.register_command('plugin.ispconfig3_autoreply.save', function () {
        var input_text = rcube_find_object('_autoreplybody');
        var input_subject = rcube_find_object('_autoreplysubject');
        var input_enabled = rcube_find_object('_autoreplyenabled');

        if (input_text.value == '' && input_enabled.checked) {
            parent.rcmail.display_message(rcmail.gettext('ispconfig3_autoreply.textempty'), 'error');
            input_text.focus();
        }
        else if (input_subject.value == '') {
            parent.rcmail.display_message(rcmail.gettext('ispconfig3_autoreply.textempty'), 'error');
            input_subject.focus();
        }
        else {
            document.forms.autoreply_form.submit();
        }
    }, true);

    if (rcmail.env.action.startsWith('plugin.ispconfig3_autoreply')) {
        var start = $('#autoreplystarton');
        var end = $('#autoreplyendby');

        // Do not chain the widgets: chaining sets the start picker's maxDate to
        // the currently stored end date, which prevents navigating to future
        // dates (or past years) when an old range is loaded.
        start.datetime();
        end.datetime();

        // Keep the end date at least one day after the start date without
        // restricting navigation in the pickers.
        end.datetime('option', 'minDate', start.datetime('value'));

        start.on('datetimechange', function (event, data) {
            if (!data || !data.value) {
                return;
            }

            if (end.datetime('value') < data.value) {
                var parts = data.value.split(/[- :]/);
                var date = new Date(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
                var pad = function (n) { return ('0' + n).slice(-2); };

                date.setDate(date.getDate() + 1);
                end.datetime('value',
                    date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
                    ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()));
            }

            end.datetime('option', 'minDate', data.value);
        });

        $('input:not(:hidden)').first().focus();
    }
});