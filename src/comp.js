import {getPassTypes, issueComplimentary, issuePending, listPendingPasses, formatCode, gql} from '../../tuftcrowd-membership/lib/membership.js';
import {autoEmail, saveAndEmail} from '../../tuftcrowd-membership/lib/pass-email.js';
window.TC = {getPassTypes, issueComplimentary, issuePending, listPendingPasses, formatCode, gql, autoEmail, saveAndEmail};
