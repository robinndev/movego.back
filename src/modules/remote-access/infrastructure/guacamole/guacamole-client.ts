import axios from 'axios';
import * as qs from 'qs';

export async function login() {
  console.log('Logging in to Guacamole...');

  try {
    const body = qs.stringify({
      username: process.env.GUAC_USERNAME,
      password: process.env.GUAC_PASSWORD,
    });

    const res = await axios.post(`${process.env.GUAC_API}/api/tokens`, body, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    console.log('Login response:', res.data);
    return res.data.authToken;
  } catch (error: any) {
    console.log(
      'Login failed:',
      error?.response?.data || error.message || error,
    );
    throw error;
  }
}

export async function fetchTree(token: string) {
  const res = await axios.get(
    `${process.env.GUAC_API}/api/session/data/postgresql/connectionGroups/ROOT/tree`,
    {
      headers: { 'Guacamole-Token': token },
    },
  );

  console.log('Tree response:', res.data);
  return res.data;
}

export async function createTunnel(connectionId: string) {
  const token = await login();
  const clientId = `c/${connectionId}`;
  return { token, clientId };
}
