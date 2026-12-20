export async function getData() {
  //this is for when the pc is on the local network
  // const url = 'http://127.0.0.1:8005/';
  // this an alias to the pcs from the emulator
  const url = 'http://10.0.2.2:8005/';
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    //closing the stream need to do some arons
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

export async function getUser(userName, userPassword) {
  const url =
    'http://10.0.2.2:8005' +
    //const url ='http://127.0.0.1:8005'
    '/login/' +
    userName +
    '?user_password=' +
    userPassword;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

export async function createUser(userName, userPassword) {
  const url =
    'http://10.0.2.2:8005' +
    //const url ='http://127.0.0.1:8005'
    '/create-user/' +
    userName +
    '?password=' +
    userPassword;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}

//getData();
//getUser('hugo', '123');
