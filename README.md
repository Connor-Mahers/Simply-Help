# Simply Help — website source

A complete, responsive static marketing site. Your supplied three PNG logos are included unchanged. The illustrative hero photo was AI-generated for this design, and does not depict actual Simply Help staff. All fonts are hosted locally; their open font licences are in assets/fonts.

## Preview on your PC

1. Extract the ZIP.
2. Open index.html in your web browser.
3. To test over HTTP, open a terminal in the extracted folder and run `python -m http.server 8000`, then visit http://localhost:8000.
4. Both the enquiry form and Simply Custom quotation form can prepare and copy local drafts. It cannot send anything in pre-launch mode.

## Email setup

When the domain is validated and your mailbox has been created and tested:

1. Open js/config.js in a text editor.
2. Set businessEmail to your actual mailbox (e.g. hello@simplyhelp.co.uk, only if that address has been created).
3. Complete the launch checklist below.
4. Set enquiriesEnabled to true. The email link and draft-to-email actions will then appear on both forms.
5. Test from desktop and mobile. The visitor opens their own mail app and manually sends the message. There is no form delivery server, automated email system or database.

Never place a mailbox password, secret token or API key in the repository.

## Review before going live

- Confirm the domain registration and check the business name/trademark position.
- Review all service descriptions, operating hours and exclusions. The agreed working prices are £199/5 hours, £399/12 hours, £699/25 hours and £45/hour pay as you go, plus bespoke quotes. Confirm tax treatment and final service terms before launch.
- Replace privacy.html's pre-launch explanation with your complete privacy notice, including business identity, contact details, host/email providers and appropriate UK privacy information. Review service agreements and data handling arrangements before processing any client customer information.
- Add required business details and terms to the footer once they are known. Do not claim limited-company status unless actually registered.
- Set the verified business email and enable enquiries only when the above is complete.
- Remove the noindex,nofollow meta tags from index.html and the final privacy.html when intentionally launching. Add a canonical URL and full social preview metadata when the final domain is connected.
- Test the business email, mobile navigation and contact links after deployment.

## Updating the existing repository

The pricing update ZIP contains only changed files. Extract it and upload its contents into the repository root, preserving the css and js folder paths. Existing assets and js/config.js remain unchanged. Commit the changes and check both forms in preview mode.

## Put the source on GitHub

Create a repository named simply-help-website (private is fine), then upload the contents of this ZIP into the repository root, not an extra containing folder. Keep the assets, css and js folders intact.

The site consists of ordinary HTML, CSS and JavaScript. No npm installation, build step, server code or database is required.

### Hosting

The source is technically compatible with GitHub Pages, but GitHub's Pages terms restrict using the service to operate an online business:
https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
Check with GitHub before deploying a commercial site on Pages. A GitHub repository can still be used for version control without using GitHub Pages hosting.

An alternative is a static-site host that permits your business use, such as Cloudflare Pages with a connected GitHub repository, subject to its current terms, quotas and plan. See:
https://developers.cloudflare.com/pages/get-started/git-integration/
https://developers.cloudflare.com/pages/configuration/custom-domains/

For a static site, choose the no-framework option, no build command and the repository root as the output directory (or the equivalent settings shown by your host). Once you have a working preview, confirm your custom domain and follow the selected host's DNS instructions. Verify HTTPS and test the apex and www versions. Do not change nameservers or mail records until you understand the effect on your mailbox. Preserve MX and other required email DNS records.

Nothing is deployed by this ZIP.

## Main files

- index.html — homepage, services, about, process, pricing, FAQ, custom quote and enquiry
- privacy.html — pre-launch privacy placeholder (replace before going live)
- 404.html — page not found, intended for the live custom-domain root
- css/site.css — styling, responsive layout and brand colours
- js/config.js — editable email and launch switch
- js/site.js — navigation, enquiry draft, package selection and copy functionality
- assets/ — supplied logos, generated illustrative photography and licensed local fonts

Brand colours: navy #293447, dusty pink #D77D9B, soft blush #FFF5F7. A darker pink is used for live text to improve contrast.
