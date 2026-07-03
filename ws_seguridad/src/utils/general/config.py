import configparser
import os

CFG = configparser.ConfigParser()
config_path = os.path.join(os.path.abspath(os.path.dirname(__file__)), 'config.cfg')
CFG.read(config_path, encoding='utf-8')

AMBIENTE = os.environ.get('APP_ENV', CFG.get('AMBIENTE', 'env'))

class Parametros:
    db_user = os.environ.get('DB_USER', CFG[AMBIENTE]['db_user'])
    db_pass = os.environ.get('DB_PASS', CFG[AMBIENTE]['db_pass'])
    db_host = os.environ.get('DB_HOST', CFG[AMBIENTE]['db_host'])
    db_name = os.environ.get('DB_NAME', CFG[AMBIENTE]['db_name'])
    db_port = os.environ.get('DB_PORT', CFG[AMBIENTE]['db_port'])
    secret_jwt = os.environ.get('SECRET_JWT', CFG[AMBIENTE]['secret_jwt'])
    jwt_time_end = os.environ.get('JWT_TIME_END', CFG[AMBIENTE]['jwt_time_end'])
