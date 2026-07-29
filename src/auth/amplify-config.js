import { Amplify } from 'aws-amplify';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: 'ap-south-1_WdpubG4Cq',
      userPoolClientId: '4k62nqrjpmlb9bhjmfoeqj9akg',
    },
  },
});
