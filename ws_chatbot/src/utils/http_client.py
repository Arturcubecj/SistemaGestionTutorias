import requests
from src.utils.general.logs import HandleLogs


class HttpClient:

    @staticmethod
    def get(url, headers=None, params=None, timeout=5):
        """
        Realiza una petición HTTP GET.

        Args:
            url (str): URL del servicio.
            headers (dict): Cabeceras HTTP.
            params (dict): Parámetros de consulta.
            timeout (int): Tiempo máximo de espera.

        Returns:
            dict | None: Respuesta en formato JSON o None si ocurre un error.
        """
        try:
            response = requests.get(
                url=url,
                headers=headers,
                params=params,
                timeout=timeout
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.RequestException as e:
            HandleLogs.write_error(f"HTTP GET Error: {str(e)}")
            return None

    @staticmethod
    def post(url, json=None, headers=None, timeout=5):
        """
        Realiza una petición HTTP POST.

        Args:
            url (str): URL del servicio.
            json (dict): Cuerpo de la petición.
            headers (dict): Cabeceras HTTP.
            timeout (int): Tiempo máximo de espera.

        Returns:
            dict | None: Respuesta en formato JSON o None si ocurre un error.
        """
        try:
            response = requests.post(
                url=url,
                json=json,
                headers=headers,
                timeout=timeout
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.RequestException as e:
            HandleLogs.write_error(f"HTTP POST Error: {str(e)}")
            return None

    @staticmethod
    def put(url, json=None, headers=None, timeout=5):
        """
        Realiza una petición HTTP PUT.
        """
        try:
            response = requests.put(
                url=url,
                json=json,
                headers=headers,
                timeout=timeout
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.RequestException as e:
            HandleLogs.write_error(f"HTTP PUT Error: {str(e)}")
            return None

    @staticmethod
    def delete(url, json=None, headers=None, timeout=5):
        """
        Realiza una petición HTTP DELETE.
        """
        try:
            response = requests.delete(
                url=url,
                json=json,
                headers=headers,
                timeout=timeout
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.RequestException as e:
            HandleLogs.write_error(f"HTTP DELETE Error: {str(e)}")
            return None